/**
 * How much empty space an icon leaves beside its drawing, left and right, on
 * the 15-unit grid. scripts/icons.ts writes it into each icon, so a button can
 * pull an icon into its padding by that much (optical alignment).
 * See docs/decisions/0014-optical-icon-alignment.md.
 *
 * Covers what Radix Icons draw with: `path` with absolute `M L H V C Z`
 * commands, `rect` and `circle`, transformed by `matrix()` or `rotate()`. Anything
 * else throws, as scripts/icons.ts does for unexpected markup.
 */
import type { Shape } from './icons';

/** Empty space beside the drawing, in units of the 15-unit grid. */
export interface Insets {
  left: number;
  right: number;
}

type Point = [number, number];

/** A path's commands with their numbers. Numbers come first, so `1e-5` isn't read as a command. */
function pathCommands(d: string): { command: string; values: number[] }[] {
  const tokens = d.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?|[a-z]/gi) ?? [];
  const commands: { command: string; values: number[] }[] = [];
  for (const token of tokens) {
    if (/^[a-z]$/i.test(token)) commands.push({ command: token, values: [] });
    else if (commands.length === 0) throw new Error(`A path starting with a number: "${d}"`);
    else commands.at(-1)?.values.push(Number(token));
  }
  return commands;
}

/** Every point a path's outline reaches horizontally: ends of segments and the x-extrema of curves. */
function pathPoints(d: string): Point[] {
  const points: Point[] = [];
  let current: Point = [0, 0];
  let start: Point = [0, 0];
  for (const { command, values } of pathCommands(d)) {
    const take = (count: number) => {
      if (values.length % count !== 0) throw new Error(`Bad arguments for ${command} in "${d}"`);
      const groups: number[][] = [];
      for (let i = 0; i < values.length; i += count) groups.push(values.slice(i, i + count));
      return groups;
    };
    switch (command) {
      case 'M':
        take(2).forEach(([x = 0, y = 0], index) => {
          current = [x, y];
          if (index === 0) start = current;
          points.push(current);
        });
        break;
      case 'L':
        for (const [x = 0, y = 0] of take(2)) points.push((current = [x, y]));
        break;
      case 'H':
        for (const [x = 0] of take(1)) points.push((current = [x, current[1]]));
        break;
      case 'V':
        for (const [y = 0] of take(1)) points.push((current = [current[0], y]));
        break;
      case 'C':
        for (const [x1 = 0, y1 = 0, x2 = 0, y2 = 0, x = 0, y = 0] of take(6)) {
          for (const t of cubicExtrema(current[0], x1, x2, x)) {
            points.push([cubic(current[0], x1, x2, x, t), cubic(current[1], y1, y2, y, t)]);
          }
          points.push((current = [x, y]));
        }
        break;
      case 'Z':
      case 'z':
        current = start;
        break;
      default:
        throw new Error(`Unsupported path command "${command}" in "${d}"`);
    }
  }
  return points;
}

function cubic(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

/** The `t` in (0, 1) where a cubic's coordinate turns: roots of its derivative. */
function cubicExtrema(p0: number, p1: number, p2: number, p3: number): number[] {
  const a = -p0 + 3 * p1 - 3 * p2 + p3;
  const b = 2 * (p0 - 2 * p1 + p2);
  const c = p1 - p0;
  let roots: number[];
  if (Math.abs(a) < 1e-12) {
    roots = Math.abs(b) < 1e-12 ? [] : [-c / b];
  } else {
    const discriminant = b * b - 4 * a * c;
    if (discriminant < 0) return [];
    const root = Math.sqrt(discriminant);
    roots = [(-b + root) / (2 * a), (-b - root) / (2 * a)];
  }
  return roots.filter((t) => t > 0 && t < 1);
}

/** `[a, b, c, d, e, f]`, as in SVG's `matrix()`. */
type Matrix = [number, number, number, number, number, number];

/** The transforms Radix Icons use: `matrix(a b c d e f)` and `rotate(angle cx cy)`. */
function parseTransform(transform: string): Matrix {
  const match = /^(matrix|rotate)\(([^)]*)\)$/.exec(transform.trim());
  const values =
    match?.[2]
      ?.trim()
      .split(/[\s,]+/)
      .map(Number) ?? [];
  if (match?.[1] === 'matrix' && values.length === 6) return values as Matrix;
  if (match?.[1] === 'rotate' && (values.length === 1 || values.length === 3)) {
    const [degrees = 0, cx = 0, cy = 0] = values;
    const radians = (degrees * Math.PI) / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    // translate(cx cy) rotate(angle) translate(-cx -cy)
    return [cos, sin, -sin, cos, cx - cx * cos + cy * sin, cy - cx * sin - cy * cos];
  }
  throw new Error(`Unsupported transform "${transform}"`);
}

function apply([a, b, c, d, e, f]: Matrix, [x, y]: Point): Point {
  return [a * x + c * y + e, b * x + d * y + f];
}

function shapePoints({ tag, attributes }: Shape): Point[] {
  const attribute = Object.fromEntries(attributes);
  const number = (name: string) => Number(attribute[name] ?? 0);
  let points: Point[];
  switch (tag) {
    case 'path':
      if (attribute.d === undefined) throw new Error('A path without d');
      points = pathPoints(attribute.d);
      break;
    case 'circle':
      // A transformed circle's extremes aren't these points; Radix never transforms one.
      if (attribute.transform !== undefined) throw new Error('Unsupported transformed <circle>');
      points = [
        [number('cx') - number('r'), number('cy')],
        [number('cx') + number('r'), number('cy')],
      ];
      break;
    case 'rect': {
      const [x, y, width, height] = [number('x'), number('y'), number('width'), number('height')];
      // Rounded corners don't reach further than the square ones, and Radix
      // only turns rects by right angles, where the corners stay the extremes.
      points = [
        [x, y],
        [x + width, y],
        [x, y + height],
        [x + width, y + height],
      ];
      break;
    }
    default:
      throw new Error(`Unsupported shape <${tag}>`);
  }
  const transform = attribute.transform;
  if (transform === undefined) return points;
  const matrix = parseTransform(transform);
  return points.map((point) => apply(matrix, point));
}

/** The grid Radix Icons are drawn on: a 15 by 15 `viewBox`. */
const grid = 15;

/**
 * The empty space between each side of the frame and the ink, in grid units,
 * rounded to a hundredth. Shapes that spill past the frame count as touching it.
 */
export function iconInsets(shapes: Shape[]): Insets {
  const xs = shapes.flatMap(shapePoints).map(([x]) => x);
  if (xs.length === 0) throw new Error('An icon without shapes');
  const round = (value: number) => Math.round(Math.max(0, value) * 100) / 100;
  return { left: round(Math.min(...xs)), right: round(grid - Math.max(...xs)) };
}
