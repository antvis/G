import type { BBox, Point } from './types';
import { distance, piMod } from './util';

// 偏导数 x
function derivativeXAt(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  xRotation: number,
  startAngle: number,
  endAngle: number,
  angle: number,
) {
  return (
    -1 * rx * Math.cos(xRotation) * Math.sin(angle) -
    ry * Math.sin(xRotation) * Math.cos(angle)
  );
}

// 偏导数 y
function derivativeYAt(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  xRotation: number,
  startAngle: number,
  endAngle: number,
  angle: number,
) {
  return (
    -1 * rx * Math.sin(xRotation) * Math.sin(angle) +
    ry * Math.cos(xRotation) * Math.cos(angle)
  );
}

// x 的极值
function xExtrema(rx: number, ry: number, xRotation: number) {
  return Math.atan((-ry / rx) * Math.tan(xRotation));
}

// y 的极值
function yExtrema(rx: number, ry: number, xRotation: number) {
  return Math.atan(ry / (rx * Math.tan(xRotation)));
}

// 根据角度求 x 坐标
function xAt(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  xRotation: number,
  angle: number,
) {
  return (
    rx * Math.cos(xRotation) * Math.cos(angle) -
    ry * Math.sin(xRotation) * Math.sin(angle) +
    cx
  );
}

// 根据角度求 y 坐标
function yAt(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  xRotation: number,
  angle: number,
) {
  return (
    rx * Math.sin(xRotation) * Math.cos(angle) +
    ry * Math.cos(xRotation) * Math.sin(angle) +
    cy
  );
}

// Stationary points of squared distance on the unrotated ellipse.
// For the two halves use (rx cos t, ±ry sin t), 0 < t < π.
function stationaryAngles(rx: number, ry: number, x: number, y: number) {
  const a = rx * x;
  const b = ry * y;
  const d = ry * ry - rx * rx;
  if (d === 0) return [Math.atan2(b, a)];
  if (b === 0) {
    const angles = [0, Math.PI];
    if (Math.abs(a) < Math.abs(d)) {
      const t = Math.acos(-a / d);
      angles.push(t, -t);
    }
    return angles;
  }

  const angles: number[] = [];
  for (const side of [1, -1]) {
    const c = side * b;
    // Dividing the derivative by 2 sin t gives a + d cos t - c cot t.
    // It is monotone between the roots of sin³ t = c / d.
    const cuts = [0];
    if (c / d > 0 && c / d < 1) {
      const t = Math.asin(Math.cbrt(c / d));
      cuts.push(t, Math.PI - t);
    }
    cuts.push(Math.PI);
    const slope = (t: number) => {
      const cos = Math.cos(t);
      return (a + d * cos) * Math.sin(t) - c * cos;
    };

    let left = -c;
    for (let i = 1; i < cuts.length; i++) {
      let lo = cuts[i - 1];
      let hi = cuts[i];
      const right = hi === Math.PI ? c : slope(hi);
      if (right === 0) angles.push(side * hi);
      if (left < 0 && right > 0) {
        // Only a change from decreasing to increasing can give a minimum.
        for (let j = 0; j < 50; j++) {
          const mid = (lo + hi) / 2;
          if (slope(mid) < 0) lo = mid;
          else hi = mid;
        }
        angles.push(side * ((lo + hi) / 2));
      }
      left = right;
    }
  }
  return angles;
}

// 根据角度获取，x,y
function getPoint(rx: number, ry: number, angle: number): Point {
  return {
    x: rx * Math.cos(angle),
    y: ry * Math.sin(angle),
  };
}

// 旋转
function rotate(x: number, y: number, angle: number) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return [x * cos - y * sin, x * sin + y * cos];
}

function boundsAngles(start: number, end: number, extremum: number) {
  const lower = Math.min(start, end);
  const upper = Math.max(start, end);
  const angles = [start, end];
  // Extrema alternate every half turn. Later turns repeat the same two values.
  const first = extremum + Math.ceil((lower - extremum) / Math.PI) * Math.PI;
  if (first < upper) angles.push(first);
  if (first + Math.PI < upper) angles.push(first + Math.PI);
  return angles;
}

export function box(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  xRotation: number,
  startAngle: number,
  endAngle: number,
): BBox {
  const xDim = xExtrema(rx, ry, xRotation);
  let minX = Infinity;
  let maxX = -Infinity;
  const xs = boundsAngles(startAngle, endAngle, xDim);

  for (let i = 0; i < xs.length; i++) {
    const x = xAt(cx, cy, rx, ry, xRotation, xs[i]);
    if (x < minX) {
      minX = x;
    }
    if (x > maxX) {
      maxX = x;
    }
  }

  const yDim = yExtrema(rx, ry, xRotation);
  let minY = Infinity;
  let maxY = -Infinity;
  const ys = boundsAngles(startAngle, endAngle, yDim);

  for (let i = 0; i < ys.length; i++) {
    const y = yAt(cx, cy, rx, ry, xRotation, ys[i]);
    if (y < minY) {
      minY = y;
    }
    if (y > maxY) {
      maxY = y;
    }
  }

  return {
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
  };
}

export function nearestPoint(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  xRotation: number,
  startAngle: number,
  endAngle: number,
  x0: number,
  y0: number,
) {
  const [x, y] = rotate(x0 - cx, y0 - cy, -xRotation);
  const lower = Math.min(startAngle, endAngle);
  const upper = Math.max(startAngle, endAngle);
  const turn = 2 * Math.PI;
  const candidates = [endAngle];
  for (const angle of stationaryAngles(rx, ry, x, y)) {
    const first = angle + Math.ceil((lower - angle) / turn) * turn;
    if (first <= upper) candidates.push(angle);
  }

  let relativePoint = getPoint(rx, ry, startAngle);
  let shortest = Math.hypot(relativePoint.x - x, relativePoint.y - y);
  for (const candidate of candidates) {
    const point = getPoint(rx, ry, candidate);
    const dist = Math.hypot(point.x - x, point.y - y);
    if (dist < shortest) {
      shortest = dist;
      relativePoint = point;
    }
  }
  // 旋转到 xRotation 的角度
  const vector = rotate(relativePoint.x, relativePoint.y, xRotation);
  return {
    x: vector[0] + cx,
    y: vector[1] + cy,
  };
}

export function pointDistance(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  xRotation: number,
  startAngle: number,
  endAngle: number,
  x0: number,
  y0: number,
) {
  const np = nearestPoint(
    cx,
    cy,
    rx,
    ry,
    xRotation,
    startAngle,
    endAngle,
    x0,
    y0,
  );
  return distance(np.x, np.y, x0, y0);
}

export function pointAt(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  xRotation: number,
  startAngle: number,
  endAngle: number,
  t: number,
): Point {
  const angle = (endAngle - startAngle) * t + startAngle;
  return {
    x: xAt(cx, cy, rx, ry, xRotation, angle),
    y: yAt(cx, cy, rx, ry, xRotation, angle),
  };
}

export function tangentAngle(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  xRotation: number,
  startAngle: number,
  endAngle: number,
  t: number,
) {
  const angle = (endAngle - startAngle) * t + startAngle;
  const dx = derivativeXAt(
    cx,
    cy,
    rx,
    ry,
    xRotation,
    startAngle,
    endAngle,
    angle,
  );
  const dy = derivativeYAt(
    cx,
    cy,
    rx,
    ry,
    xRotation,
    startAngle,
    endAngle,
    angle,
  );
  return piMod(Math.atan2(dy, dx));
}
