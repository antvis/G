import {
  angleAtSegments,
  distanceAtSegment,
  lengthOfSegment,
  pointAtSegments,
} from './segments';
import type { BBox, PointTuple } from './types';

export function box(points: PointTuple[]): BBox {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i];
    minX = Math.min(minX, x);
    minY = Math.min(minY, y);
    maxX = Math.max(maxX, x);
    maxY = Math.max(maxY, y);
  }
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}
export function length(points: PointTuple[]) {
  return lengthOfSegment(points);
}
export function pointAt(points: PointTuple[], t: number) {
  return pointAtSegments(points, t);
}
export function pointDistance(points: PointTuple[], x: number, y: number) {
  return distanceAtSegment(points, x, y);
}
export function tangentAngle(points: PointTuple[], t: number) {
  return angleAtSegments(points, t);
}
