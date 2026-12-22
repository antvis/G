import {
  polygonPointAt,
  polygonTangentAngle,
  polylinePointAt,
  polylineTangentAngle,
} from '@antv/g-math';

describe('segment sampling', () => {
  it('uses the first nonzero edge when the starting vertex is repeated', () => {
    const points: [number, number][] = [
      [2, 3],
      [2, 3],
      [2, 7],
      [5, 7],
    ];

    expect(polylinePointAt(points, 0)).toEqual({ x: 2, y: 3 });
    expect(polylineTangentAngle(points, 0)).toBeCloseTo(Math.PI / 2);
    expect(polygonPointAt(points, 0)).toEqual({ x: 2, y: 3 });
    expect(polygonTangentAngle(points, 0)).toBeCloseTo(Math.PI / 2);
  });

  it('returns the shared point and a zero angle if all vertices coincide', () => {
    const points: [number, number][] = [
      [2, 3],
      [2, 3],
    ];

    expect(polylinePointAt(points, 0.5)).toEqual({ x: 2, y: 3 });
    expect(polylineTangentAngle(points, 0.5)).toBe(0);
  });
});
