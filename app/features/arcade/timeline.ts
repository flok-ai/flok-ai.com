export const duration = 48;
export const stills = [
  0,
  0.4,
  1,
  2.8,
  3.6,
  5,
  8,
  11.7,
  13,
  17,
  20,
  24,
  28,
  32,
  35,
  39,
  41,
  43,
  46,
  48,
];

export const narration = [
  'Kubernetes supplies each agent’s identity.',
  'The exchange verifies the identity. The role display lights up.',
  'A separate, repository-scoped key for each agent.',
  'Planner: reading repo-a is allowed.',
  'Planner: writing code is denied. Same key, same permissions.',
  'Coder: its own identity, its own key.',
  'Coder: read code, push code, and write pull requests in repo-a.',
  'A repo-a key does not grant access to repo-b.',
  'Planner: “I’m a coder.”',
  'Exchange: “K8s says: planner.” No new key issued.',
  'Identity determines access. A claim cannot change it.',
];

const narrationChanges = [
  [0, 0],
  [2.5, 1],
  [3.5, 2],
  [10.5, 3],
  [12, 4],
  [15.5, 5],
  [18.5, 6],
  [29.5, 7],
  [32, 10],
  [40, 8],
  [42, 9],
  [46, 10],
] as const;

export const doors = {
  read: {
    x: 675,
    y: 370,
  },
  push: {
    x: 807,
    y: 370,
  },
  pr: {
    x: 807,
    y: 205,
  },
  foreign: {
    x: 675,
    y: 205,
  },
};

const start = {
  x: 58,
  y: 354,
};
const broker = {
  x: 150,
  y: 354,
};
const pickup = {
  x: 347,
  y: 275,
};
const corridorIn = {
  x: 440,
  y: 275,
};
const corridorOut = {
  x: 570,
  y: 275,
};
const exit = {
  x: 505,
  y: 275,
};
const belowExit = {
  x: 505,
  y: 430,
};
const afterPushDenial = {
  x: 775,
  y: 370,
};
const afterForeignDenial = {
  x: 643,
  y: 205,
};

interface Point {
  x: number
  y: number
}

type Role = 'planner' | 'coder';
export type DoorAction = keyof typeof doors;

export interface ArcadeAgent {
  role: Role
  point: Point
  hasKey: boolean
  coin: boolean
  action: DoorAction | null
  allowed: boolean
  effect: number
  facing: number
  rotation: number
  opacity: number
  local: number
  encore?: boolean
}

export interface ArcadeFrame {
  time: number
  agents: ArcadeAgent[]
  phase: number
  claim: boolean
  reply: boolean
  role: Role
}

export function clamp (value: number) {
  return Math.max(0, Math.min(1, value));
}

function move (from: Point, to: Point, progress: number): Point {
  const ratio = clamp(progress);
  return {
    x: Math.round((from.x + (to.x - from.x) * ratio) / 2) * 2,
    y: Math.round((from.y + (to.y - from.y) * ratio) / 2) * 2,
  };
}

function exitOpacity (point: Point) {
  // Fade only after the entire 54px sprite clears the y=326 exit boundary.
  return 1 - clamp((point.y - 382) / 48);
}

// A role receives its own key only after the exchange, at local second 5.
function workRoute (role: Role, local: number): ArcadeAgent | null {
  const isPlanner = role === 'planner';
  if (local < 0 || local >= (isPlanner ? 21 : 29)) {
    return null;
  }

  let point = { ...start };
  let action: DoorAction | null = null;
  let allowed = false;
  let effect = 0;
  let facing = 1;
  let rotation = 0;
  let opacity = 1;
  let walking = false;

  function travel (from: Point, to: Point, startsAt: number, seconds: number) {
    point = move(from, to, (local - startsAt) / seconds);
    walking = true;
    facing = to.x < from.x ? -1 : 1;
  }

  function visitDoor (name: DoorAction, startsAt: number, accessGranted: boolean) {
    point = { ...doors[name] };
    action = name;
    allowed = accessGranted;
    effect = clamp((local - startsAt) / 1.5);
    if (accessGranted) {
      opacity = 1 - 0.75 * Math.sin(effect * Math.PI);
    } else {
      point.x -= Math.round(Math.sin(effect * Math.PI / 2) * 32);
      point.y -= Math.round(Math.sin(effect * Math.PI) * 22);
      rotation = -Math.sin(effect * Math.PI) * 0.35;
    }
  }

  if (local < 0.8) {
    point = { ...start };
  } else if (local < 2.5) {
    travel(start, broker, 0.8, 1.7);
  } else if (local < 3.5) {
    point = { ...broker };
  } else if (local < 5) {
    travel(broker, pickup, 3.5, 1.5);
  } else if (local < 7) {
    travel(pickup, corridorIn, 5, 2);
  } else if (local < 8.5) {
    travel(corridorIn, corridorOut, 7, 1.5);
  } else if (local < 10.5) {
    travel(corridorOut, doors.read, 8.5, 2);
  } else if (local < 12) {
    visitDoor('read', 10.5, true);
  } else if (local < 14) {
    travel(doors.read, doors.push, 12, 2);
  } else if (local < 15.5) {
    visitDoor('push', 14, !isPlanner);
  } else if (isPlanner) {
    if (local < 18) {
      travel(afterPushDenial, exit, 15.5, 2.5);
    } else {
      travel(exit, belowExit, 18, 3);
      opacity = exitOpacity(point);
    }
  } else if (local < 18) {
    travel(doors.push, doors.pr, 15.5, 2.5);
  } else if (local < 19.5) {
    visitDoor('pr', 18, true);
  } else if (local < 21.5) {
    travel(doors.pr, doors.foreign, 19.5, 2);
  } else if (local < 23) {
    visitDoor('foreign', 21.5, false);
  } else if (local < 26) {
    travel(afterForeignDenial, exit, 23, 3);
  } else {
    travel(exit, belowExit, 26, 3);
    opacity = exitOpacity(point);
  }

  if (walking) {
    point.y -= Math.floor(local * 8) % 2 * 2;
  }

  return {
    role,
    point,
    hasKey: local >= 5,
    coin: local >= 0.8 && local < 3,
    action,
    allowed,
    effect,
    facing,
    rotation,
    opacity,
    local,
  };
}

function identityClaim (time: number): ArcadeAgent {
  let point = move(start, broker, (time - 38) / 2);
  if (time >= 45.5) {
    point = move(exit, belowExit, (time - 45.5) / 2.5);
  } else if (time >= 44) {
    point = move(broker, exit, (time - 44) / 1.5);
  }

  return {
    role: 'planner',
    point,
    hasKey: false,
    coin: false,
    action: null,
    allowed: false,
    effect: 0,
    facing: 1,
    rotation: 0,
    opacity: time >= 45.5 ? exitOpacity(point) : 1,
    local: 0,
    encore: true,
  };
}

export function doorFrame (seconds: number): ArcadeFrame {
  const time = Math.max(0, Math.min(duration, seconds));
  const agents = [workRoute('planner', time), workRoute('coder', time - 8)].filter(agent => agent !== null);
  if (time >= 38) {
    agents.push(identityClaim(time));
  }

  return {
    time,
    agents,
    phase: narrationChanges.findLast(([startsAt]) => time >= startsAt)?.[1] ?? 0,
    claim: time >= 40 && time < 44,
    reply: time >= 42 && time < 46,
    role: time >= 8 && time < 38 ? 'coder' : 'planner',
  };
}
