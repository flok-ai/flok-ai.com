// A deterministic visual simulation. No GitHub requests or real agent work.
export const QUANTUM = 250;
export const COLORS = {
  planner: '#bd9af5',
  coder: '#57d9c6',
  reviewer: '#ef9dcd',
};
export const FIELD = {
  width: 1560,
  height: 650,
};
export const TIMING = {
  message: 1500,
  transfer: 1200,
  blink: 750,
  delivery: 1500,
};
export function makeBoxes () {
  const merges = [
    {
      col: 1,
      row: 0,
      cols: 2,
      rows: 1,
    },
    {
      col: 8,
      row: 1,
      cols: 1,
      rows: 2,
    },
    {
      col: 4,
      row: 3,
      cols: 2,
      rows: 1,
    },
  ];
  const boxes = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 10; col++) {
      const merge = merges.find(m => col >= m.col && col < m.col + m.cols && row >= m.row && row < m.row + m.rows);
      if (merge && (col !== merge.col || row !== merge.row)) {
        continue;
      }
      const cols = merge?.cols ?? 1, rows = merge?.rows ?? 1;
      boxes.push({
        id: `b${row}-${col}`,
        col,
        row,
        cols,
        rows,
        x: 34 + col * 150,
        y: 48 + row * 146,
        w: cols * 150 - 40,
        h: rows * 146 - 44,
      });
    }
  }
  return boxes;
}
const boxList = makeBoxes();
export const blinkOpacity = elapsed => elapsed < 250 ? 0.65 : elapsed < 500 ? 0.3 : 0;
export function createFactory ({ maxIssues = 6 } = {}) {
  let time = 0, remainder = 0, serial = 0, nextSpawn = 0, completed = 0;
  let issues = [];
  const events = [];
  function log (type, issue, extra = {}) {
    events.push({
      type,
      at: time,
      issueId: issue.id,
      ...extra,
    });
    if (events.length > 200) {
      events.shift();
    }
  }
  function occupied () {
    const used = new Set();
    for (const i of issues) {
      used.add(i.box);
      if (i.target) {
        used.add(i.target);
      }
    }
    return used;
  }
  function chooseBox (issueId, stage, avoid) {
    const used = occupied();
    const available = boxList.filter(b => !used.has(b.id) && b.id !== avoid);
    if (!available.length) {
      return null;
    }
    // Different routes per issue, no implicit stage columns. Large boxes get turns too.
    const preferred = (issueId + stage) % 3 === 0 ? available.filter(b => b.cols > 1 || b.rows > 1) : available;
    const pool = preferred.length ? preferred : available;
    return pool[(issueId * 7 + stage * 11) % pool.length].id;
  }
  function beginStage (i, role) {
    i.role = role;
    i.state = 'working';
    i.since = time;
    i.target = null;
    i.message = '';
    const b = boxList.find(b => b.id === i.box);
    i.workDuration = (5 + (i.id * 3 + i.stage * 7) % 6 + (b.cols > 1 ? 2 : 0)) * 1000;
    log('started', i, {
      box: i.box,
      role,
    });
  }
  function nextRole (i) {
    return i.role === 'planner' ? 'coder' : i.role === 'coder' ? 'reviewer' : 'coder';
  }
  function spawn () {
    const id = 101 + serial, box = chooseBox(id, 0);
    if (!box) {
      return;
    }
    const i = {
      id,
      box,
      role: 'planner',
      state: 'working',
      since: time,
      stage: 0,
      revisions: 0,
      target: null,
      message: '',
    };
    serial++;
    issues.push(i);
    beginStage(i, 'planner');
    // The first three issues are visible within two seconds of playback.
    const arrivalDelay = serial < 3 ? 750 : serial < 6 ? 2500 : 4500;
    nextSpawn = time + arrivalDelay;
  }
  function beat () {
    for (const i of issues) {
      const age = time - i.since;
      if (i.state === 'working' && age >= i.workDuration) {
        i.state = 'message';
        i.since = time;
        i.approved = i.role === 'reviewer' && (i.id % 2 === 0 || i.revisions > 0);
        i.message = i.role === 'planner' ? 'Plan ready' : i.role === 'coder' ? 'PR ready' : i.approved ? 'Approved' : 'Needs edits';
        log('message', i, { message: i.message });
      } else if (i.state === 'message' && age >= TIMING.message) {
        if (i.approved) {
          i.state = 'delivery';
          i.since = time;
          log('delivered', i, { box: i.box });
        } else {
          const target = chooseBox(i.id, i.stage + 1, i.box);
          if (target) {
            i.target = target;
            i.state = 'transfer';
            i.since = time;
            log('reserved', i, {
              source: i.box,
              target,
            });
          }
        }
      } else if (i.state === 'transfer' && age >= TIMING.transfer) {
        const source = i.box;
        i.box = i.target;
        i.stage++;
        if (i.role === 'reviewer') {
          i.revisions++;
        }
        const role = nextRole(i);
        beginStage(i, role);
        log('arrived', i, {
          source,
          box: i.box,
        });
      }
    }
    issues = issues.filter((i) => {
      if (i.state === 'delivery' && time - i.since >= TIMING.delivery) {
        completed++;
        log('finished', i);
        return false;
      }
      return true;
    });
    if (time >= nextSpawn && issues.length < maxIssues) {
      spawn();
    }
  }
  beat();
  return {
    advance (ms = 1000) {
      if (!Number.isFinite(ms) || ms < 0) {
        throw new RangeError('Advance requires nonnegative milliseconds');
      }
      remainder += ms;
      while (remainder >= QUANTUM) {
        remainder -= QUANTUM;
        time += QUANTUM;
        beat();
      }
      return this.snapshot();
    },
    snapshot () {
      return {
        time,
        completed,
        issues: issues.map(i => ({ ...i })),
        events: events.map(e => ({ ...e })),
      };
    },
  };
}
export function poseFor (issue, box, time, reduced = false) {
  const age = time - issue.since;
  const beat = Math.floor(age / 1000);
  const positions = box.cols > 1
    ? [
      0.2,
      0.5,
      0.8,
      0.5,
    ]
    : [
      0.5,
      0.5,
      0.55,
      0.45,
    ];
  const progress = positions[(beat + issue.id) % positions.length];
  let x = box.x + 23 + (box.w - 46) * progress, y = box.y + box.h - 11;
  let opacity = 1, hop = 0;
  if (issue.state === 'working' && !reduced) {
    hop = [
      0,
      box.rows > 1 ? 30 : 10,
      0,
      5,
    ][(beat + issue.id) % 4];
  }
  if ((issue.state === 'transfer' || issue.state === 'delivery') && !reduced) {
    opacity = blinkOpacity(age);
    y += Math.min(2, Math.floor(age / 250)) * 5;
  } else if (issue.state !== 'working' || reduced) {
    x = box.x + box.w / 2;
  }
  return {
    x: Math.round(x / 2) * 2,
    y: Math.round((y - hop) / 2) * 2,
    opacity,
    facing: box.cols > 1 && (beat + issue.id) % 4 > 1 ? -1 : 1,
  };
}
export function documentPose (issue, boxes, time) {
  const source = boxes.find(b => b.id === issue.box), age = time - issue.since;
  if (issue.state === 'transfer') {
    const target = boxes.find(b => b.id === issue.target);
    const f = Math.min(3, Math.floor(age / 300)) / 3;
    const start = {
      x: source.x + source.w / 2,
      y: source.y + 25,
    };
    const end = {
      x: target.x + target.w / 2,
      y: target.y + target.h / 2,
    };
    return {
      x: Math.round(start.x + (end.x - start.x) * f),
      y: Math.round(start.y + (end.y - start.y) * f) - [
        0,
        16,
        16,
        0,
      ][Math.min(3, Math.floor(age / 300))],
      opacity: 1,
      checked: false,
    };
  }
  if (issue.state === 'delivery') {
    const step = Math.min(3, Math.floor(age / 500));
    return {
      x: source.x + source.w / 2,
      y: source.y - step * 12,
      opacity: [
        1,
        0.6,
        0.25,
        0,
      ][step],
      checked: true,
    };
  }
  return null;
}
