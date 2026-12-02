// Controller tests with a small DOM adapter. These do not replace browser QA.
import assert from 'node:assert/strict';
import { mountWorkflow } from '../app/utils/workflow.mjs';

class Element {
  dataset = {};
  hidden = false;
  attrs = {};
  events = new Map();
  textContent = '';
  innerHTML = '';
  focused = false;
  classList = { toggle () {} };
  addEventListener (name, fn) {
    if (!this.events.has(name)) {
      this.events.set(name, new Set());
    }
    this.events.get(name).add(fn);
  }

  removeEventListener (name, fn) {
    this.events.get(name)?.delete(fn);
  }

  dispatch (name) {
    this.events.get(name)?.forEach(fn => fn());
  }

  setAttribute (name, value) {
    this.attrs[name] = value;
  }

  focus () {
    this.focused = true;
  }

  replaceChildren (...nodes) {
    this.children = nodes;
  }
}

const savedGlobals = Object.fromEntries([
  'window',
  'document',
  'IntersectionObserver',
  'setTimeout',
  'clearTimeout',
].map(key => [key, globalThis[key]]));
let timerId = 0;
const timers = new Map();
let observer;
function createEnvironment (reduced = false) {
  timers.clear();
  const fields = Object.fromEntries([
    'play',
    'approve',
    'replay',
    'detail-kicker',
    'detail-title',
    'detail-body',
    'artifact-type',
    'artifact-id',
    'artifact-content',
    'artifact-footer',
    'status',
  ].map(name => [name, new Element()]));
  const buttons = [
    'Define',
    'Build',
    'Verify',
    'Review',
    'Merge',
  ].map((name) => {
    const button = new Element();
    const title = new Element();
    title.textContent = name;
    const state = new Element();
    button.querySelector = selector => selector === '.stage-name' ? title : state;
    return button;
  });
  const board = new Element();
  board.querySelectorAll = () => buttons;
  board.querySelector = selector => fields[selector.slice(6, -1)];
  const doc = new Element();
  doc.hidden = false;
  doc.querySelector = () => board;
  doc.createElement = tag => ({ tag });
  doc.createTextNode = text => ({ text });
  const media = new Element();
  media.matches = reduced;
  globalThis.document = doc;
  globalThis.window = { matchMedia: () => media };
  globalThis.IntersectionObserver = class {
    constructor (callback) {
      this.callback = callback;
      observer = this;
    }

    observe () {}
    disconnect () {
      this.disconnected = true;
    }

    visible (value) {
      this.callback([{ isIntersecting: value }]);
    }
  };
  globalThis.setTimeout = (fn) => {
    timers.set(++timerId, fn);
    return timerId;
  };
  globalThis.clearTimeout = id => timers.delete(id);
  const tick = () => {
    const entry = timers.entries().next().value;
    assert.ok(entry, 'expected a scheduled transition');
    timers.delete(entry[0]);
    entry[1]();
  };
  return {
    fields,
    board,
    buttons,
    doc,
    media,
    tick,
  };
}

try {
  const env = createEnvironment();
  const cleanup = mountWorkflow(document);
  assert.equal(timers.size, 0, 'does not play before intersection');
  observer.visible(true);
  assert.equal(timers.size, 1);
  env.tick();
  assert.equal(env.board.dataset.stage, '1');
  env.tick();
  assert.equal(env.board.dataset.stage, '2');
  env.tick();
  assert.equal(env.board.dataset.stage, '3');
  assert.equal(timers.size, 0, 'review gate does not automatically advance');
  assert.equal(env.fields.approve.hidden, false);
  env.fields.approve.dispatch('click');
  assert.equal(env.board.dataset.stage, '4');
  assert.equal(env.fields.replay.focused, true);
  assert.equal(timers.size, 0, 'merge is the end of the demo');
  env.fields.replay.dispatch('click');
  assert.equal(env.board.dataset.stage, '0');
  env.fields.play.dispatch('click');
  assert.equal(timers.size, 0, 'pause clears scheduled work');
  env.fields.play.dispatch('click');
  observer.visible(false);
  assert.equal(timers.size, 0, 'offscreen clears scheduled work');
  observer.visible(true);
  env.doc.hidden = true;
  env.doc.dispatch('visibilitychange');
  assert.equal(timers.size, 0, 'hidden tab clears scheduled work');
  env.doc.hidden = false;
  env.doc.dispatch('visibilitychange');
  assert.equal(timers.size, 1);
  env.buttons[2].dispatch('click');
  assert.equal(env.board.dataset.stage, '2');
  assert.equal(timers.size, 0, 'manual selection pauses playback');
  assert.equal(env.buttons[2].attrs['aria-pressed'], 'true');
  cleanup();
  assert.equal(observer.disconnected, true);
  assert.ok(env.buttons.every(button => [...button.events.values()].every(set => set.size === 0)), 'unmount removes listeners');

  const reduced = createEnvironment(true);
  const cleanupReduced = mountWorkflow(document);
  observer.visible(true);
  assert.equal(timers.size, 0, 'reduced motion starts paused');
  reduced.buttons[3].dispatch('click');
  assert.equal(reduced.fields.approve.hidden, false, 'manual controls work with reduced motion');
  reduced.fields.replay.dispatch('click');
  assert.equal(timers.size, 0, 'replay respects reduced motion');
  cleanupReduced();
  console.log('PASS: review gate, merge completion, replay, pause, visibility, stage selection, reduced motion, focus, and cleanup.');
} finally {
  Object.entries(savedGlobals).forEach(([key, value]) => {
    if (value === undefined) {
      delete globalThis[key];
    } else {
      globalThis[key] = value;
    }
  });
}
