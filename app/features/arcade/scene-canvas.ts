import { goosePaths } from '~/utils/goose-sprite.mjs';
import { doors, field } from './timeline';
import type { ArcadeScene } from './timeline';

export const tokenArt = {
  coin: 'M6 0H18V3H21V6H24V18H21V21H18V24H6V21H3V18H0V6H3V3H6Z',
  letter: 'M7 6H10V11H12V9H14V7H17V10H15V12H13V14H15V16H17V19H14V17H12V15H10V19H7Z',
  key: 'M3 0H12V3H15V6H30V12H27V15H24V12H21V15H18V12H15V15H12V18H3V15H0V3H3ZM5 5H10V12H5Z',
};

const palette = {
  background: '#191d29',
  wall: '#485263',
  edge: '#606b7d',
  text: '#e2e6ee',
  muted: '#a3acbb',
  planner: '#bd9af5',
  coder: '#57d9c6',
  orange: '#f4a04f',
  green: '#6eddac',
  red: '#ed8b99',
};

export function createArcadeCanvas (canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) {
    return;
  }
  const ctx = context;
  const goose = {
    body: new Path2D(goosePaths.body),
    belly: new Path2D(goosePaths.belly),
    beakAndFeet: new Path2D(goosePaths.beakAndFeet),
    eye: new Path2D(goosePaths.eye),
  };
  const coin = new Path2D(tokenArt.coin);
  const letter = new Path2D(tokenArt.letter);
  const key = new Path2D(tokenArt.key);
  const beltTop = new Path2D('M96 180H207L228 197H111Z');
  const beltEdge = new Path2D('M96 180H207L210 183H99Z');
  const beltSlats = new Path2D('M103 182L118 197M123 182L138 197M143 182L158 197M163 182L178 197M183 182L198 197M203 182L218 197');

  function rect (x: number, y: number, width: number, height: number, color: string) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), width, height);
  }

  const fontFamily = getComputedStyle(canvas).getPropertyValue('--font-mono').trim() || 'monospace';

  function text (label: string, x: number, y: number, size: number, color = palette.text, weight = 400) {
    ctx.font = `${weight} ${size}px ${fontFamily}`;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.fillText(label, Math.round(x), Math.round(y));
  }

  function drawToken (type: 'coin' | 'key', x: number, y: number, color: string) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.fill(type === 'coin' ? coin : key, 'evenodd');
    if (type === 'coin') {
      ctx.fillStyle = '#66421c';
      ctx.fill(letter);
    }
    ctx.restore();
  }

  function drawConveyor () {
    rect(99, 138, 43, 72, '#121720');

    ctx.fillStyle = '#526078';
    ctx.fill(beltTop);
    ctx.fillStyle = '#758198';
    ctx.fill(beltEdge);
    ctx.strokeStyle = '#313c50';
    ctx.lineWidth = 2;
    ctx.stroke(beltSlats);
    rect(111, 197, 117, 15, '#293448');
    rect(111, 197, 117, 3, '#667388');
    rect(114, 204, 111, 5, '#212b3c');
    for (const x of [
      131,
      173,
      215,
    ]) {
      rect(x - 5, 200, 10, 10, palette.edge);
      rect(x - 2, 203, 4, 4, '#313b4e');
    }
    rect(124, 212, 13, 4, palette.wall);
    rect(210, 212, 13, 4, palette.wall);
  }

  function drawEntranceHousing () {
    // The front wall hides the part of the belt and goose still inside the factory.
    rect(44, 83, 98, 59, '#404b5f');
    rect(44, 142, 72, 74, '#404b5f');
    rect(50, 89, 86, 47, '#313b4e');
    rect(50, 136, 60, 74, '#313b4e');
    rect(44, 83, 98, 6, palette.edge);
    rect(44, 210, 72, 6, palette.wall);
    rect(110, 136, 32, 6, '#536176');
    rect(110, 142, 6, 68, '#536176');
    rect(60, 105, 7, 7, palette.coder);
    rect(72, 105, 7, 7, palette.edge);
    for (const y of [
      168,
      177,
      186,
    ]) {
      rect(60, y, 31, 4, '#222b3c');
    }
  }

  function drawBroker (scene: ArcadeScene) {
    const active = scene.broker !== 'ready';
    const indicator = active ? palette[scene.role] : palette.orange;

    ctx.save();
    ctx.translate(355, 58);
    ctx.scale(1.45, 1.45);
    rect(24, -22, 36, 7, palette.wall);
    rect(32, -26, 20, 4, palette.edge);
    rect(-8, 5, 100, 105, palette.wall);
    rect(-8, 20, 5, 77, palette.edge);
    rect(87, 20, 5, 77, '#343d4c');
    rect(0, -10, 84, 31, palette.edge);
    rect(4, -6, 76, 23, '#252b37');
    text('TOKEN', 42, 3, 9);
    text('BROKER', 42, 14, 9);
    rect(5, 26, 74, 30, palette.edge);
    rect(8, 29, 68, 24, palette.background);
    text(scene.broker === 'verified' ? scene.role : scene.broker, 42, 45, 10, active ? indicator : palette.muted);

    rect(12, 64, 60, 21, palette.edge);
    text('K', 25, 79, 12, palette.background, 700);
    rect(52, 68, 5, 13, palette.background);
    rect(-4, 91, 92, 10, '#343d4c');
    rect(3, 94, 25, 2, palette.edge);
    rect(3, 98, 25, 2, palette.edge);
    rect(64, 93, 15, 3, palette.orange);
    rect(64, 98, 15, 3, palette.orange);
    rect(-12, 103, 108, 6, palette.edge);

    for (const x of [8, 70]) {
      rect(x - 2, -17, 10, 7, '#343d4c');
      rect(x, -18, 6, 6, indicator);
    }
    for (const x of [3, 78]) {
      for (const y of [-3, 15]) {
        rect(x, y, 2, 2, palette.muted);
      }
    }
    ctx.restore();
  }

  function drawDoors (result: ArcadeScene['door']) {
    for (const [index, door] of doors.entries()) {
      const active = result?.index === index;
      const color = active ? (result.allowed ? palette.green : palette.red) : palette.edge;

      ctx.save();
      ctx.translate(door.x, field.floor - 7);
      ctx.scale(1.45, 1.45);
      rect(-22, -55, 44, 56, active ? color : palette.wall);
      rect(-18, -51, 36, 52, palette.background);
      rect(-27, 0, 54, 4, color);
      ctx.restore();

      text('repo-a', door.x, 70, 11, palette.muted);
      text(door.permission, door.x, 90, 12);
      if (active) {
        text(result.allowed ? '✓' : '×', door.x, 45, 23, color, 700);
      }
    }
  }

  function drawGoose (scene: ArcadeScene, pose: ArcadeScene['poses'][number]) {
    const y = field.floor - 84 - pose.lift;
    const color = palette[scene.role];
    ctx.save();
    ctx.translate(pose.x, y);
    ctx.scale(3, 3);
    ctx.fillStyle = color;
    ctx.fill(goose.body);
    ctx.fillStyle = '#d5efeb';
    ctx.fill(goose.belly);
    ctx.fillStyle = palette.orange;
    ctx.fill(goose.beakAndFeet);
    ctx.fillStyle = palette.background;
    ctx.fill(goose.eye);
    ctx.restore();

    drawToken('coin', pose.x + 23, y - 27, '#ffd273');
    if (scene.key === 'issued') {
      drawToken('key', 468, 150, color);
    } else if (scene.key === 'held') {
      drawToken('key', pose.x + 54, y - 24, color);
    }
  }

  function draw (scene: ArcadeScene, pose: ArcadeScene['poses'][number]) {
    rect(0, 0, field.width, field.height, palette.background);
    drawConveyor();
    drawBroker(scene);
    drawDoors(scene.door);
    drawGoose(scene, pose);
    drawEntranceHousing();
  }

  function resize (width: number, devicePixelRatio: number) {
    const pixelRatio = Math.min(devicePixelRatio || 1, 2);
    const scale = width * pixelRatio / field.width;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(field.height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }

  return {
    draw,
    resize,
  };
}
