// Mount the actual section in Vue with an in-memory renderer and a controlled clock.
import assert from 'node:assert/strict';
import { getEventListeners } from 'node:events';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { createRenderer, markRaw, nextTick } from 'vue';
import { compileScript, parse } from 'vue/compiler-sfc';

const componentUrl = new URL('../app/features/workflow/WorkflowSection.vue', import.meta.url);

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
const { default: WorkflowSection } = await import(componentUrl.href);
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
  const app = renderer.createApp(WorkflowSection);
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

try {
  const env = await mountWorkflow();
  assert.equal(env.timers.size, 0, 'does not play before intersection');
  env.observer.visible(true);
  assert.equal(env.timers.size, 1);
  await env.tick();
  assert.equal(env.board.props['data-stage'], 1);
  await env.tick();
  assert.equal(env.board.props['data-stage'], 2);
  await env.tick();
  assert.equal(env.board.props['data-stage'], 3);
  assert.equal(env.timers.size, 0, 'review gate does not automatically advance');
  assert.equal(env.approve.props.hidden, false);
  assert.equal(env.play.props.hidden, true);
  await env.approve.props.onClick();
  assert.equal(env.board.props['data-stage'], 4);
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
  console.log('PASS: review gate, merge completion, replay, pause, visibility, stage selection, reduced motion, focus, and cleanup.');
} finally {
  for (const key of globals) {
    if (Object.hasOwn(savedGlobals, key)) {
      globalThis[key] = savedGlobals[key];
    } else {
      delete globalThis[key];
    }
  }
}
