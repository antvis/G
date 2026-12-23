import {
  polygonPointAt,
  polygonTangentAngle,
  polylinePointAt,
  polylineTangentAngle,
} from '@antv/g-math';

describe('segment sampling', () => {
  it('keeps the incoming tangent at an exact interior vertex', () => {
    const points: [number, number][] = [
      [0, 0],
      [7, 0],
      [7, 18],
    ];
    expect(polylinePointAt(points, 7 / 25)).toEqual({ x: 7, y: 0 });
    expect(polylineTangentAngle(points, 7 / 25)).toBe(0);
  });

  it('reaches the last nonzero edge after six equal steps', () => {
    const points: [number, number][] = [
      [0, 0],
      [1, 0],
      [2, 0],
      [2, 1],
      [1, 1],
      [0, 1],
    ];

    expect(polygonPointAt(points, 1)).toEqual({ x: 0, y: 0 });
    expect(polygonTangentAngle(points, 1)).toBeCloseTo(-Math.PI / 2);
    points.push([0, 2], [0, 2]);
    expect(polylinePointAt(points, 1)).toEqual({ x: 0, y: 2 });
    expect(polylineTangentAngle(points, 1)).toBeCloseTo(Math.PI / 2);
  });

  it('samples the tail even when the sum of length ratios rounds down', () => {
    const points: [number, number][] = Array.from({ length: 15 }, (_, i) => [
      0,
      i,
    ]);
    const t = 1 - Number.EPSILON;
    expect(polylinePointAt(points, t)?.y).toBeCloseTo(14);
    expect(polylineTangentAngle(points, t)).toBeCloseTo(Math.PI / 2);
  });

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
