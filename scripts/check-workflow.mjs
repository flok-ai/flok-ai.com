// Mount the interactive board with the published YAML and a controlled clock.
import assert from 'node:assert/strict';
import { getEventListeners } from 'node:events';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { createRenderer, markRaw, nextTick } from 'vue';
import { compileScript, parse } from 'vue/compiler-sfc';
import { parse as parseYaml } from 'yaml';
import { workflowSchema } from '../app/features/workflow/content-schema.ts';

const componentUrl = new URL('../app/components/homepage/WorkflowBoard.vue', import.meta.url);
const yamlUrl = new URL('../content/homepage/workflow.yml', import.meta.url);
const { stages } = workflowSchema.parse(parseYaml(readFileSync(yamlUrl, 'utf8')));

const hook = registerHooks({
  load (url, context, nextLoad) {
    if (url !== componentUrl.href) {
      return nextLoad(url, context);
    }
    const filename = componentUrl.pathname;
    const { descriptor, errors } = parse(readFileSync(componentUrl, 'utf8'), { filename });
    assert.deepEqual(errors, []);
    const { content } = compileScript(descriptor, {
      id: 'workflow-check',
      inlineTemplate: true,
      templateOptions: { compilerOptions: { hoistStatic: false } },
    });
    return {
      format: 'module-typescript',
      source: content,
      shortCircuit: true,
    };
  },
});
const { default: WorkflowBoard } = await import(componentUrl.href);
hook.deregister();

function element (tag, text = '') {
  return markRaw({
    tag,
    text,
    props: {},
    children: [],
    parent: null,
  });
}

function remove (node) {
  const parent = node.parent;
  if (parent) {
    parent.children.splice(parent.children.indexOf(node), 1);
    node.parent = null;
  }
}

const renderer = createRenderer({
  createElement: tag => element(tag),
  createText: text => element('#text', text),
  createComment: text => element('#comment', text),
  setText (node, text) {
    node.text = text;
  },
  setElementText (node, text) {
    node.text = text;
    node.children = [];
  },
  patchProp (node, name, previous, next) {
    node.props[name] = next;
  },
  insert (node, parent, anchor) {
    remove(node);
    const index = anchor ? parent.children.indexOf(anchor) : parent.children.length;
    parent.children.splice(index, 0, node);
    node.parent = parent;
  },
  remove,
  parentNode: node => node.parent,
  nextSibling: node => node.parent?.children[node.parent.children.indexOf(node) + 1],
});

function find (node, attribute) {
  if (Object.hasOwn(node.props, attribute)) {
    return node;
  }
  for (const child of node.children) {
    const found = find(child, attribute);
    if (found) {
      return found;
    }
  }
}

const globals = [
  'window',
  'document',
  'IntersectionObserver',
  'setTimeout',
  'clearTimeout',
];

const savedGlobals = Object.fromEntries(globals.filter(key => Object.hasOwn(globalThis, key)).map(key => [key, globalThis[key]]));

async function mountWorkflow (reduced = false) {
  const timers = new Map();
  const doc = Object.assign(new EventTarget(), { hidden: false });
  const motion = Object.assign(new EventTarget(), { matches: reduced });
  let nextTimerId = 0;
  let observer;
  globalThis.document = doc;
  globalThis.window = { matchMedia: () => motion };
  globalThis.IntersectionObserver = class {
    constructor (callback) {
      this.callback = callback;
      observer = this;
    }

    observe (board) {
      this.board = board;
    }

    disconnect () {
      this.disconnected = true;
    }

    visible (value) {
      this.callback([{ isIntersecting: value }]);
    }
  };
  globalThis.setTimeout = (callback, delay) => {
    assert.equal(delay, 3600);
    timers.set(++nextTimerId, callback);
    return nextTimerId;
  };
  globalThis.clearTimeout = id => timers.delete(id);

  const root = element('root');
  // The board uses stage IDs even if the YAML keys are reordered.
  const reorderedStages = Object.fromEntries(Object.entries(stages).reverse());
  const app = renderer.createApp(WorkflowBoard, { stages: reorderedStages });
  app.mount(root);
  await nextTick();

  const control = (attribute) => {
    const node = find(root, attribute);
    assert.ok(node, 'expected ' + attribute + ' in the rendered section');
    return node;
  };
  const board = control('data-workflow');
  assert.ok(observer.board === board, 'observer watches the rendered board');
  const buttons = board.children.find(child => child.props.class === 'pipeline').children.filter(child => child.tag === 'button');
  assert.equal(buttons.length, 5);
  const play = control('data-play');
  const approve = control('data-approve');
  const replay = control('data-replay');
  replay.focus = (options) => {
    replay.focusOptions = options;
  };

  return {
    board,
    control,
    buttons,
    play,
    approve,
    replay,
    timers,
    observer,
    doc,
    motion,
    async tick () {
      const entry = timers.entries().next().value;
      assert.ok(entry, 'expected a scheduled transition');
      timers.delete(entry[0]);
      entry[1]();
      await nextTick();
    },
    unmount () {
      app.unmount();
      assert.equal(root.children.length, 0, 'unmount removes the interactive section');
      assert.equal(timers.size, 0, 'unmount clears scheduled work');
      assert.equal(observer.disconnected, true);
      assert.equal(getEventListeners(doc, 'visibilitychange').length, 0);
      assert.equal(getEventListeners(motion, 'change').length, 0);
    },
  };
}

function assertStageCopy (env, id, index) {
  const stage = stages[id];
  const button = env.buttons[index];
  const number = String(index + 1).padStart(2, '0');
  assert.equal(env.board.props['data-stage'], index);
  assert.equal(button.children.find(node => node.props.class === 'stage-number').text, `${number} / ${stage.role}`);
  assert.equal(button.children.find(node => node.props.class === 'stage-name').text, stage.name);
  assert.equal(button.children.find(node => node.props.class === 'stage-caption').text, stage.caption);
  assert.equal(button.children.find(node => node.props.class === 'stage-state').text, stage.state);
  assert.equal(env.control('data-detail-kicker').text, stage.kicker);
  assert.equal(env.control('data-detail-title').text, stage.title);
  assert.equal(env.control('data-detail-body').text, stage.body);
  assert.equal(env.control('data-artifact-type').text, stage.artifact.type);
  assert.equal(env.control('data-artifact-id').text, stage.artifact.file);
  const artifact = env.control('data-artifact-content');
  assert.deepEqual(artifact.children.filter(node => node.tag === '#text' && node.text).map(node => node.text), stage.artifact.lines);
  assert.equal(env.control('data-artifact-footer').text, stage.artifact.footer);
  assert.equal(env.control('data-status').text, `${number} / ${stage.name} · ${stage.status}`);
}

try {
  const env = await mountWorkflow();
  assertStageCopy(env, 'define', 0);
  assert.equal(env.timers.size, 0, 'does not play before intersection');
  env.observer.visible(true);
  assert.equal(env.timers.size, 1);
  await env.tick();
  assertStageCopy(env, 'build', 1);
  await env.tick();
  assertStageCopy(env, 'verify', 2);
  await env.tick();
  assertStageCopy(env, 'review', 3);
  assert.equal(env.timers.size, 0, 'review gate does not automatically advance');
  assert.equal(env.approve.props.hidden, false);
  assert.equal(env.play.props.hidden, true);
  await env.approve.props.onClick();
  assertStageCopy(env, 'merge', 4);
  assert.deepEqual(env.replay.focusOptions, { preventScroll: true });
  assert.equal(env.timers.size, 0, 'merge is the end of the demo');

  env.replay.props.onClick();
  await nextTick();
  assert.equal(env.board.props['data-stage'], 0);
  env.play.props.onClick();
  assert.equal(env.timers.size, 0, 'pause clears scheduled work');
  env.play.props.onClick();
  env.observer.visible(false);
  assert.equal(env.timers.size, 0, 'offscreen clears scheduled work');
  env.observer.visible(true);
  env.doc.hidden = true;
  env.doc.dispatchEvent(new Event('visibilitychange'));
  assert.equal(env.timers.size, 0, 'hidden tab clears scheduled work');
  env.doc.hidden = false;
  env.doc.dispatchEvent(new Event('visibilitychange'));
  assert.equal(env.timers.size, 1);
  env.buttons[2].props.onClick();
  await nextTick();
  assert.equal(env.board.props['data-stage'], 2);
  assert.equal(env.timers.size, 0, 'manual selection pauses playback');
  assert.deepEqual(env.buttons.map(button => button.props['aria-pressed']), [
    false,
    false,
    true,
    false,
    false,
  ]);
  env.play.props.onClick();
  assert.equal(env.timers.size, 1);
  env.unmount();

  const reduced = await mountWorkflow(true);
  reduced.observer.visible(true);
  assert.equal(reduced.timers.size, 0, 'reduced motion starts paused');
  reduced.buttons[3].props.onClick();
  await nextTick();
  assert.equal(reduced.approve.props.hidden, false, 'manual controls work with reduced motion');
  reduced.replay.props.onClick();
  await nextTick();
  assert.equal(reduced.timers.size, 0, 'replay respects reduced motion');
  reduced.play.props.onClick();
  assert.equal(reduced.timers.size, 1, 'play is available with reduced motion');
  reduced.motion.dispatchEvent(Object.assign(new Event('change'), { matches: true }));
  assert.equal(reduced.timers.size, 0, 'a change to reduced motion pauses playback');
  reduced.unmount();
  console.log('PASS: YAML stage copy, review gate, merge completion, replay, pause, visibility, stage selection, reduced motion, focus, and cleanup.');
} finally {
  for (const key of globals) {
    if (Object.hasOwn(savedGlobals, key)) {
      globalThis[key] = savedGlobals[key];
    } else {
      delete globalThis[key];
    }
  }
}
