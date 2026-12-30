import { arcBox, arcNearestPoint } from '@antv/g-math';

describe('arc bounds', () => {
  it.each([2, -2])(
    'includes all extrema after a shift of %i turns',
    (turns) => {
      const start = turns * 2 * Math.PI;
      const box = arcBox(2, 3, 10, 5, 0, start, start + 2 * Math.PI);
      expect(box.x).toBeCloseTo(-8);
      expect(box.y).toBeCloseTo(-2);
      expect(box.width).toBeCloseTo(20);
      expect(box.height).toBeCloseTo(10);
    },
  );

  it('keeps the bounds of a rotated arc when moving the angles and reversing the sweep', () => {
    const reference = arcBox(1, 2, 8, 3, Math.PI / 4, -1, 2);
    const shift = 4 * Math.PI;
    const box = arcBox(1, 2, 8, 3, Math.PI / 4, shift + 2, shift - 1);
    expect(box.x).toBeCloseTo(reference.x);
    expect(box.y).toBeCloseTo(reference.y);
    expect(box.width).toBeCloseTo(reference.width);
    expect(box.height).toBeCloseTo(reference.height);
  });
});

describe('arc nearest point', () => {
  it('compares both endpoints across the angle cut', () => {
    const point = arcNearestPoint(0, 0, 5, 5, 0, 0, Math.PI / 2, 6, -1);
    expect(point.x).toBeCloseTo(5, 10);
    expect(point.y).toBeCloseTo(0, 10);
  });

  it.each([
    [-1, 1],
    [1, -1],
    [4 * Math.PI - 1, 4 * Math.PI + 1],
  ])(
    'projects onto a rotated ellipse inside the sweep [%f, %f]',
    (start, end) => {
      const point = arcNearestPoint(3, 4, 8, 2, Math.PI / 2, start, end, 3, 15);
      expect(point.x).toBeCloseTo(3, 10);
      expect(point.y).toBeCloseTo(12, 10);
    },
  );

  it('finds the other local minimum when the whole-ellipse projection is outside', () => {
    const point = arcNearestPoint(0, 0, 10, 2, 0, 0, Math.PI, 0, -1);
    expect(point.x).toBeCloseTo(0, 10);
    expect(point.y).toBeCloseTo(2, 10);
  });

  it('handles a query on the major axis and a full turn', () => {
    const point = arcNearestPoint(0, 0, 5, 3, 0, 0, 2 * Math.PI, 1.6, 0);
    expect(point.x).toBeCloseTo(2.5, 10);
    expect(Math.abs(point.y)).toBeCloseTo(3 * Math.sqrt(0.75), 10);
  });

  it('projects a point outside the ellipse onto a non-axis normal', () => {
    // (4.8, 2.4) is on the ellipse and (0.9, 3.2) is an outward normal.
    const point = arcNearestPoint(0, 0, 8, 3, 0, 0, Math.PI, 5.7, 5.6);
    expect(point.x).toBeCloseTo(4.8, 10);
    expect(point.y).toBeCloseTo(2.4, 10);
  });

  it('returns a point on the arc for a circle queried at its center', () => {
    const point = arcNearestPoint(0, 0, 4, 4, 0, 1, 1, 0, 0);
    expect(point.x).toBeCloseTo(4 * Math.cos(1), 10);
    expect(point.y).toBeCloseTo(4 * Math.sin(1), 10);
  });
});
