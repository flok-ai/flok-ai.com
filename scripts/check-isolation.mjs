import assert from 'node:assert/strict';
import { mountIsolation } from '../app/utils/isolation.mjs';

const savedGlobals = Object.fromEntries([
  'window',
  'document',
  'IntersectionObserver',
  'requestAnimationFrame',
  'cancelAnimationFrame',
].map(key => [key, globalThis[key]]));
const createEventTarget = () => ({
  handlers: new Map(),
  addEventListener (name, fn) {
    this.handlers.set(name, fn);
  },
  removeEventListener (name) {
    this.handlers.delete(name);
  },
});
const frames = new Map();
let frameId = 0;
let observer;
let top = 700;
const geese = Array.from({ length: 3 }, () => ({ style: { transform: '' } }));
const scene = {
  querySelectorAll: () => geese,
  getBoundingClientRect: () => ({
    top,
    height: 800,
  }),
};
const media = {
  ...createEventTarget(),
  matches: false,
};

try {
  globalThis.window = {
    ...createEventTarget(),
    innerHeight: 900,
    matchMedia: () => media,
  };
  globalThis.document = {
    ...createEventTarget(),
    hidden: false,
    querySelector: () => scene,
  };
  globalThis.requestAnimationFrame = (fn) => {
    frames.set(++frameId, fn);
    return frameId;
  };
  globalThis.cancelAnimationFrame = id => frames.delete(id);
  globalThis.IntersectionObserver = class {
    constructor (fn) {
      this.fn = fn;
      observer = this;
    }

    observe () {}
    disconnect () {
      this.disconnected = true;
    }
  };
  const drawFrame = () => {
    const entries = [...frames.values()];
    frames.clear();
    entries.forEach(fn => fn());
  };
  const cleanup = mountIsolation(document);
  window.handlers.get('scroll')();
  assert.equal(frames.size, 0, 'offscreen scene does no scroll work');
  observer.fn([{ isIntersecting: true }]);
  window.handlers.get('scroll')();
  window.handlers.get('scroll')();
  assert.equal(frames.size, 1, 'scroll events coalesce into one frame');
  drawFrame();
  const initial = geese.map(goose => goose.style.transform);
  for (top = 900; top >= -800; top -= 40) {
    window.handlers.get('scroll')();
    drawFrame();
    geese.forEach((goose) => {
      const lift = Number(goose.style.transform.match(/translateY\(([-\d.]+)px\)/)[1]);
      assert.ok(lift >= -22 && lift <= 0, 'hop remains inside its movement envelope');
    });
  }
  assert.notDeepEqual(geese.map(goose => goose.style.transform), initial, 'scroll changes artwork position');
  media.matches = true;
  media.handlers.get('change')();
  assert.ok(geese.every(goose => goose.style.transform === ''), 'reduced motion resets artwork');
  window.handlers.get('scroll')();
  assert.equal(frames.size, 0, 'reduced motion schedules no frames');
  media.matches = false;
  media.handlers.get('change')();
  document.hidden = true;
  document.handlers.get('visibilitychange')();
  assert.equal(frames.size, 0, 'hidden tab cancels pending work');
  cleanup();
  assert.ok(observer.disconnected);
  assert.equal(window.handlers.size, 0);
  assert.equal(document.handlers.size, 0);
  assert.equal(media.handlers.size, 0);
  assert.equal(frames.size, 0);
  console.log('PASS: scroll positions, bounded hops, frame coalescing, reduced motion, hidden tab, and cleanup.');
} finally {
  Object.entries(savedGlobals).forEach(([key, value]) => {
    if (value === undefined) {
      delete globalThis[key];
    } else {
      globalThis[key] = value;
    }
  });
}
