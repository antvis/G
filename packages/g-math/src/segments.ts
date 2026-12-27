import { pointAt, pointDistance } from './line';
import type { Point, PointTuple, Segment } from './types';
import { distance } from './util';

function analyzePoints(points: PointTuple[]) {
  // 计算每段的长度和总的长度
  let totalLength = 0;
  const segments: Segment[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const from = points[i];
    const to = points[i + 1];
    const length = distance(from[0], from[1], to[0], to[1]);
    if (length > 0) {
      segments.push({ from, to, length });
      totalLength += length;
    }
  }
  return { segments, totalLength };
}

function locateSegment(segments: Segment[], totalLength: number, t: number) {
  // 累加长度，与计算总长度的顺序一致，避免各段占比之和小于 1。
  let traveled = 0;
  let startRatio = 0;
  for (const { from, to, length } of segments) {
    traveled += length;
    const endRatio = traveled / totalLength;
    if (t <= endRatio) {
      const ratio = (t - startRatio) / (endRatio - startRatio);
      return { from, to, ratio };
    }
    startRatio = endRatio;
  }
  return null;
}

export function lengthOfSegment(points: PointTuple[]) {
  if (points.length < 2) {
    return 0;
  }
  let totalLength = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const from = points[i];
    const to = points[i + 1];
    totalLength += distance(from[0], from[1], to[0], to[1]);
  }
  return totalLength;
}

/**
 * 按照比例在数据片段中获取点
 * @param {array} points 点的集合
 * @param {number} t 百分比 0-1
 * @return {object} 点的坐标
 */
export function pointAtSegments(points: PointTuple[], t: number): Point | null {
  // 边界判断
  if (t > 1 || t < 0 || points.length < 2) {
    return null;
  }
  const { segments, totalLength } = analyzePoints(points);
  // 多个点有可能重合
  if (totalLength === 0) {
    return {
      x: points[0][0],
      y: points[0][1],
    };
  }
  const segment = locateSegment(segments, totalLength, t);
  if (!segment) {
    return null;
  }
  const { from, to, ratio } = segment;
  return pointAt(from[0], from[1], to[0], to[1], ratio);
}

/**
 * 按照比例在数据片段中获取切线的角度
 * @param {array} points 点的集合
 * @param {number} t 百分比 0-1
 */
export function angleAtSegments(points: PointTuple[], t: number) {
  // 边界判断
  if (t > 1 || t < 0 || points.length < 2) {
    return 0;
  }
  const { segments, totalLength } = analyzePoints(points);
  const segment = locateSegment(segments, totalLength, t);
  if (!segment) {
    return 0;
  }
  const { from, to } = segment;
  return Math.atan2(to[1] - from[1], to[0] - from[0]);
}

export function distanceAtSegment(points: PointTuple[], x: number, y: number) {
  let minDistance = Infinity;
  for (let i = 0; i < points.length - 1; i++) {
    const point = points[i];
    const nextPoint = points[i + 1];
    const distance = pointDistance(
      point[0],
      point[1],
      nextPoint[0],
      nextPoint[1],
      x,
      y,
    );
    if (distance < minDistance) {
      minDistance = distance;
    }
  }
  return minDistance;
}
