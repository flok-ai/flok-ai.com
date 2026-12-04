export const field = {
  width: 1248,
  height: 248,
  floor: 216,
};

export const doors = [
  {
    x: 637,
    permission: 'contents:read',
    action: 'read code',
  },
  {
    x: 836,
    permission: 'contents:write',
    action: 'push code',
  },
  {
    x: 1063,
    permission: 'pull_requests:write',
    action: 'open a pull request',
  },
] as const;

export type Role = 'planner' | 'coder';

interface Pose {
  x: number
  lift: number
  hold: number
}

interface DoorResult {
  index: number
  allowed: boolean
}

export interface ArcadeScene {
  role: Role
  narration: string
  poses: Pose[]
  broker: 'ready' | 'verifying' | 'verified'
  key: 'pending' | 'issued' | 'held'
  door?: DoorResult
}

const step = 250;
const brokerApproach = 250;
const brokerExit = 494;

const still = (x: number, hold = 1100, lift = 0): Pose => ({
  x,
  lift,
  hold,
});

function travel (from: number, to: number): Pose[] {
  const count = Math.ceil(Math.abs(to - from) / 42);
  return Array.from({ length: count }, (_, index) => {
    const last = index + 1 === count;
    const x = Math.round(from + (to - from) * (index + 1) / count);
    return still(x, step, last || index % 2 !== 0 ? 0 : 6);
  });
}

function route (role: Role): ArcadeScene[] {
  const scenes: ArcadeScene[] = [
    {
      role,
      narration: `The ${role} emerges from Kubernetes with a yellow identity token.`,
      poses: [
        still(145, 350, 32),
        still(171, step, 17),
        still(195, 850),
      ],
      broker: 'ready',
      key: 'pending',
    },
    {
      role,
      narration: `The token broker checks the ${role}’s identity with Kubernetes.`,
      poses: [still(brokerApproach)],
      broker: 'verifying',
      key: 'pending',
    },
    {
      role,
      narration: `The broker issues a separate GitHub access token scoped to ${role} permissions in repo-a.`,
      poses: [still(brokerApproach, 1050), ...travel(brokerApproach, brokerExit)],
      broker: 'verified',
      key: 'issued',
    },
    {
      role,
      narration: `The ${role} keeps its Kubernetes identity token and carries the GitHub key to the doors.`,
      poses: [still(brokerExit, 1000), ...travel(brokerExit, doors[0].x - 96)],
      broker: 'ready',
      key: 'held',
    },
  ];

  for (const [index, door] of doors.entries()) {
    const allowed = role === 'coder' || index === 0;
    const approach = door.x - 96;
    const next = doors[index + 1];
    const poses = [still(approach, allowed ? 1100 : 350)];

    if (allowed) {
      poses.push(...travel(approach, next ? next.x - 96 : field.width + 12));
    } else {
      poses.push(still(approach - 18, 1150, 9));
    }

    scenes.push({
      role,
      narration: `${role === 'planner' ? 'Planner' : 'Coder'} request to ${door.action} in repo-a: ${allowed ? 'allowed' : 'denied'}.`,
      poses,
      broker: 'ready',
      key: 'held',
      door: {
        index,
        allowed,
      },
    });

    if (!allowed) {
      break;
    }
  }

  return scenes;
}

export const arcadeScenes = [...route('planner'), ...route('coder')];
