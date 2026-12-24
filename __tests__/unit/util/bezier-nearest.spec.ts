import { cubicNearestPoint, quadNearestPoint } from '@antv/g-math';

describe('Bezier nearest points', () => {
  it.each([1, 99])('refines near an endpoint at x = %i', (x) => {
    const quad = quadNearestPoint(0, 0, 50, 0, 100, 0, x, 3);
    expect(quad.x).toBeCloseTo(x, 2);
    expect(quad.y).toBe(0);

    const cubic = cubicNearestPoint(0, 0, 30, 0, 60, 0, 90, 0, x * 0.9, 3);
    expect(cubic.x).toBeCloseTo(x * 0.9, 2);
    expect(cubic.y).toBe(0);
  });

  it('includes the last endpoint for a fractional segment count', () => {
    const point = cubicNearestPoint(0, 0, 100, 0, 200, 0, 301, 0, 320, 4, 301);
    expect(point).toEqual({ x: 301, y: 0 });
  });
});
