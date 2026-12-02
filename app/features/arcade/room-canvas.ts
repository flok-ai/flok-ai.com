import type { ArcadeAgent, ArcadeFrame, DoorAction } from './timeline';
import { clamp, doors } from './timeline';

const mapWidth = 900;
const mapHeight = 490;
const minimumWidth = 720;
const palette = {
  background: '#191d29',
  wall: '#485263',
  edge: '#606b7d',
  text: '#e2e6ee',
  muted: '#a3acbb',
  purple: '#bd9af5',
  teal: '#57d9c6',
  orange: '#f4a04f',
  green: '#6eddac',
  red: '#ed7c88',
};
const pipes = [
  {
    x: 93,
    label: 'Kubernetes',
  },
  {
    x: 347,
    label: 'GitHub',
  },
];
const doorLabels = [
  {
    action: 'foreign',
    repo: 'repo-b',
    permission: 'contents:read',
  },
  {
    action: 'pr',
    repo: 'repo-a',
    permission: 'pull_requests:write',
  },
  {
    action: 'read',
    repo: 'repo-a',
    permission: 'contents:read',
  },
  {
    action: 'push',
    repo: 'repo-a',
    permission: 'contents:write',
  },
] as const;

export function createRoomCanvas (canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) {
    return;
  }
  const ctx = context;
  // 22×28 logical pixel goose with a slender neck, small head and low trailing body.
  const gooseBody = new Path2D('M15 1H20V3H22V7H19V19H17V23H13V25H5V23H2V21H0V17H2V19H7V17H12V15H15V7H14V3H15Z');
  const gooseBelly = new Path2D('M18 7H20V19H18V23H14V25H6V23H13V21H16V17H18Z');

  function rect (x: number, y: number, width: number, height: number, color: string) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), width, height);
  }

  function text (label: string, x: number, y: number, size = 10, color = palette.text, align: CanvasTextAlign = 'center') {
    ctx.font = `${size}px ui-monospace, SFMono-Regular, Consolas, monospace`;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(label, Math.round(x), Math.round(y));
  }

  function drawKey (x: number, y: number, color: string) {
    rect(x, y, 12, 12, color);
    rect(x + 3, y + 3, 6, 6, palette.background);
    rect(x + 4, y + 12, 4, 13, color);
    rect(x + 8, y + 16, 5, 3, color);
    rect(x + 8, y + 22, 4, 3, color);
  }

  function drawCoin (x: number, y: number) {
    rect(x + 3, y, 14, 20, '#f2c653');
    rect(x, y + 4, 20, 12, '#f2c653');
    text('K', x + 10, y + 14, 12, palette.background);
  }

  function drawRooms () {
    ctx.strokeStyle = palette.wall;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(20, 462);
    ctx.lineTo(20, 130);
    ctx.lineTo(420, 130);
    ctx.lineTo(420, 224);
    ctx.lineTo(590, 224);
    ctx.lineTo(590, 74);
    ctx.lineTo(878, 74);
    ctx.lineTo(878, 462);
    ctx.lineTo(590, 462);
    ctx.lineTo(590, 326);
    ctx.lineTo(532, 326);
    ctx.moveTo(478, 326);
    ctx.lineTo(420, 326);
    ctx.lineTo(420, 462);
    ctx.lineTo(20, 462);
    ctx.stroke();

    text('Flok Platform', 220, 102, 17);
    text('GitHub', 735, 46, 17);
    text('EXIT', 505, 350, 8, palette.muted);

    for (const { x, label } of pipes) {
      rect(x - 13, 134, 26, 80, palette.wall);
      rect(x - 24, 211, 48, 9, palette.edge);
      ctx.save();
      ctx.translate(x + 3, 175);
      ctx.rotate(-Math.PI / 2);
      text(label, 0, 0, 10, palette.text);
      ctx.restore();
    }
  }

  function drawExchange (frame: ArcadeFrame) {
    const x = 178;
    const y = 263;
    // Arcade cabinet with a stepped cap, side rails and a recessed lower panel.
    rect(x + 24, y - 22, 36, 7, palette.wall);
    rect(x + 32, y - 26, 20, 4, palette.edge);
    rect(x - 8, y + 5, 100, 105, palette.wall);
    rect(x - 8, y + 20, 5, 77, palette.edge);
    rect(x + 87, y + 20, 5, 77, '#343d4c');
    rect(x, y - 10, 84, 31, palette.edge);
    rect(x + 4, y - 6, 76, 23, '#252b37');
    text('CREDENTIAL', x + 42, y + 3, 9);
    text('EXCHANGE', x + 42, y + 14, 9);
    rect(x + 5, y + 26, 74, 30, palette.edge);
    rect(x + 8, y + 29, 68, 24, palette.background);

    const active = frame.agents.find(agent => !agent.encore && agent.local >= 2.5 && agent.local < 5);
    let color = palette.muted;
    if (frame.reply) {
      color = palette.red;
    } else if (active) {
      color = active.role === 'coder' ? palette.teal : palette.purple;
    }
    if (active && Math.floor(frame.time * 6) % 2 === 0) {
      rect(x + 8, y + 29, 68, 24, '#303b43');
    }
    if (frame.reply) {
      ctx.strokeStyle = palette.red;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 35, y + 35);
      ctx.lineTo(x + 49, y + 49);
      ctx.moveTo(x + 49, y + 35);
      ctx.lineTo(x + 35, y + 49);
      ctx.stroke();
    } else {
      text(active?.role ?? 'ready', x + 42, y + 45, 11, color);
    }
    rect(x + 12, y + 64, 60, 21, palette.edge);
    text('K', x + 25, y + 79, 12, palette.background);
    rect(x + 52, y + 68, 5, 13, palette.background);
    rect(x - 4, y + 91, 92, 10, '#343d4c');
    rect(x + 3, y + 94, 25, 2, palette.edge);
    rect(x + 3, y + 98, 25, 2, palette.edge);
    rect(x + 64, y + 93, 15, 3, palette.orange);
    rect(x + 64, y + 98, 15, 3, palette.orange);
    rect(x - 12, y + 103, 108, 6, palette.edge);

    for (const dx of [8, 70]) {
      rect(x + dx - 2, y - 17, 10, 7, '#343d4c');
      rect(x + dx, y - 18, 6, 6, active || frame.reply ? color : palette.orange);
    }
    for (const dx of [3, 78]) {
      for (const dy of [-3, 15]) {
        rect(x + dx, y + dy, 2, 2, palette.muted);
      }
    }
  }

  function drawDoor (action: DoorAction, repo: string, permission: string, frame: ArcadeFrame) {
    const { x, y } = doors[action];
    const active = frame.agents.find(agent => agent.action === action);
    const color = active ? (active.allowed ? palette.green : palette.red) : palette.edge;
    rect(x - 22, y - 55, 44, 56, palette.wall);
    rect(x - 16, y - 49, 32, 50, palette.background);
    rect(x - 27, y, 54, 5, color);
    text(repo, x, y - 82, 9, palette.muted);
    text(permission, x, y - 68, 9, palette.text);
    if (active) {
      rect(x + 10, y - 46, 6, 6, color);
      ctx.save();
      ctx.globalAlpha = Math.sin(active.effect * Math.PI);
      text(active.allowed ? '✓' : '×', x, y - 95, 22, color);
      ctx.restore();
    }
  }

  function drawAgent (agent: ArcadeAgent) {
    if (!agent.opacity) {
      return;
    }
    const color = agent.role === 'coder' ? palette.teal : palette.purple;
    ctx.save();
    ctx.globalAlpha = agent.opacity;
    ctx.translate(agent.point.x, agent.point.y);
    ctx.rotate(agent.rotation);
    ctx.scale(agent.facing, 1);

    ctx.save();
    ctx.translate(-22, -54);
    ctx.scale(2, 2);
    ctx.fillStyle = color;
    ctx.fill(gooseBody);
    ctx.fillStyle = '#f0eced';
    ctx.fill(gooseBelly);
    rect(20, 4, 6, 3, palette.orange);
    rect(17, 3, 1, 1, palette.background);
    rect(7, 25, 2, 2, palette.orange);
    rect(7, 27, 4, 1, palette.orange);
    rect(14, 24, 2, 3, palette.orange);
    rect(14, 27, 4, 1, palette.orange);
    ctx.restore();

    if (agent.hasKey) {
      drawKey(28, -31, color);
    }
    if (agent.coin) {
      const travel = clamp((agent.local - 2.4) / 0.6);
      ctx.save();
      ctx.globalAlpha *= 1 - travel;
      drawCoin(25 + travel * 40, -35);
      ctx.restore();
    }
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = agent.opacity;
    text(agent.role, agent.point.x, agent.point.y + 18, 10, color);
    ctx.restore();
  }

  function drawSpeech (label: string, x: number, y: number, color: string, tailX: number, tailY: number) {
    ctx.font = '11px ui-monospace, monospace';
    const width = ctx.measureText(label).width + 18;
    rect(x, y, width, 27, '#252b37');
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, width, 27);
    text(label, x + 9, y + 18, 11, color, 'left');
    ctx.beginPath();
    ctx.moveTo(Math.max(x + 10, Math.min(x + width - 10, tailX)), y + 27);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();
  }

  function draw (frame: ArcadeFrame) {
    ctx.clearRect(0, 0, mapWidth, mapHeight);
    rect(0, 0, mapWidth, mapHeight, palette.background);
    drawRooms();
    drawExchange(frame);

    for (const {
      action, repo, permission,
    } of doorLabels) {
      drawDoor(action, repo, permission, frame);
    }
    for (const agent of frame.agents) {
      if (!agent.encore && agent.local < 0.8) {
        const progress = clamp(agent.local / 0.8);
        drawCoin(83, 226 + Math.floor(progress * 93 / 8) * 8);
      }
      if (!agent.encore && agent.local >= 3.5 && agent.local < 5) {
        const progress = clamp((agent.local - 3.5) / 0.45);
        drawKey(343, 224 + Math.floor(progress * 20 / 4) * 4, agent.role === 'coder' ? palette.teal : palette.purple);
      }
      drawAgent(agent);
    }

    const speaker = frame.agents.find(agent => agent.encore);
    if (frame.claim && speaker) {
      drawSpeech('I\'m a coder.', 38, 222, palette.purple, speaker.point.x + 12, speaker.point.y - 51);
    }
    if (frame.reply) {
      drawSpeech('K8s says: planner.', 236, 166, palette.red, 220, 252);
    }
  }

  function resize (devicePixelRatio: number) {
    const width = Math.max(minimumWidth, canvas.getBoundingClientRect().width);
    const height = width * mapHeight / mapWidth;
    const pixelRatio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.height = `${height}px`;
    const scale = width / mapWidth * pixelRatio;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }

  return {
    draw,
    resize,
  };
}
