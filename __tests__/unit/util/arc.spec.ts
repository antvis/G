import { arcBox } from '@antv/g-math';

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
