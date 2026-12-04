import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createFactory, makeBoxes, poseFor, documentPose, COLORS } from '../app/features/factory-field/engine.mjs';

test('10×4 layout: 37 non-overlapping enclosures, three merged boxes', () => {
  const boxes = makeBoxes(), cells = new Set();
  assert.equal(boxes.length, 37);
  assert.equal(boxes.filter(b => b.cols > 1 || b.rows > 1).length, 3);
  for (const b of boxes) {
    for (let y = b.row; y < b.row + b.rows; y++) {
      for (let x = b.col; x < b.col + b.cols; x++) {
        assert(x < 10 && y < 4);
        const cell = `${x},${y}`;
        assert(!cells.has(cell));
        cells.add(cell);
      }
    }
  }
  assert.equal(cells.size, 40);
});
test('three geese are working within two seconds of startup', () => {
  const engine = createFactory();
  assert.equal(engine.snapshot().issues.length, 1);
  const issues = engine.advance(2000).issues;
  assert.equal(issues.length, 3);
  assert(issues.every(issue => issue.state === 'working'));
  assert.equal(new Set(issues.map(issue => issue.box)).size, 3);
});

test('concurrent workflows preserve identity, reserve empty targets and complete review loops', () => {
  const engine = createFactory(), boxes = makeBoxes(), finished = new Set(), messages = new Set(), phases = new Set();
  let previous = engine.snapshot(), maxConcurrent = 0, deliveries = 0;
  for (let n = 0; n < 2400; n++) {
    const snap = engine.advance(250), used = new Set();
    maxConcurrent = Math.max(maxConcurrent, snap.issues.length);
    assert(snap.issues.length <= 6);
    for (const i of snap.issues) {
      assert(COLORS[i.role]);
      phases.add(i.state);
      assert(!used.has(i.box), 'Occupied box shared');
      used.add(i.box);
      if (i.target) {
        assert.notEqual(i.target, i.box);
        assert(!used.has(i.target));
        used.add(i.target);
      }
      if (i.state === 'message') {
        messages.add(i.message);
      }
      const b = boxes.find(b => b.id === i.box), pose = poseFor(i, b, snap.time);
      if (i.state === 'working') {
        assert(pose.x - 19 >= b.x && pose.x + 19 <= b.x + b.w, 'Side boundary crossed');
        assert(pose.y - 42 >= b.y + 14 && pose.y <= b.y + b.h, 'Vertical boundary crossed');
      }
      const old = previous.issues.find(p => p.id === i.id);
      if (old && old.box !== i.box) {
        assert.equal(old.state, 'transfer');
        assert.equal(old.target, i.box);
        assert(!previous.issues.some(p => p.id !== i.id && (p.box === i.box || p.target === i.box)), 'Target not empty');
        assert.equal(i.state, 'working');
        if (old.role === 'reviewer') {
          assert.equal(i.role, 'coder');
          assert.equal(i.revisions, old.revisions + 1);
        }
      }
      const doc = documentPose(i, boxes, snap.time);
      if (i.state === 'delivery') {
        assert(i.approved);
        assert.equal(i.role, 'reviewer');
        assert(doc.checked);
        deliveries++;
      }
      if (i.state === 'transfer') {
        assert(doc && !doc.checked);
      }
    }
    for (const e of snap.events) {
      if (e.type === 'finished') {
        finished.add(e.issueId);
      }
    }
    previous = snap;
  }
  assert(maxConcurrent >= 4);
  assert(deliveries > 0);
  assert(finished.size > 5);
  for (const m of [
    'Plan ready',
    'PR ready',
    'Needs edits',
    'Approved',
  ]) {
    assert(messages.has(m));
  }
  for (const p of [
    'working',
    'message',
    'transfer',
    'delivery',
  ]) {
    assert(phases.has(p));
  }
});
test('discrete goose-down/document-up exits and still reduced-motion poses', () => {
  const box = makeBoxes().find(b => b.cols === 2), i = {
    id: 101,
    box: box.id,
    state: 'delivery',
    since: 0,
    role: 'reviewer',
  };
  const poses = [
    0,
    250,
    500,
  ].map(t => poseFor(i, box, t));
  assert.deepEqual(poses.map(p => p.opacity), [
    0.65,
    0.3,
    0,
  ]);
  assert(poses[2].y > poses[0].y);
  const docs = [
    0,
    500,
    1000,
  ].map(t => documentPose(i, [box], t));
  assert(docs[2].y < docs[0].y);
  assert.deepEqual(docs.map(p => p.opacity), [
    1,
    0.6,
    0.25,
  ]);
  assert.deepEqual(poseFor(i, box, 0, true), poseFor(i, box, 500, true));
});
test('reproducible simulation and completed issue IDs never respawn', () => {
  const a = createFactory(), b = createFactory();
  assert.deepEqual(a.advance(60000), b.advance(60000));
  const done = new Set(a.snapshot().events.filter(e => e.type === 'finished').map(e => e.issueId));
  for (let n = 0; n < 100; n++) {
    for (const i of a.advance(1000).issues) {
      assert(!done.has(i.id));
    }
  }
  assert.throws(() => a.advance(-1), RangeError);
});
