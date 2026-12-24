import { polygonBox, polylineBox } from '@antv/g-math';

describe('bounds of large point lists', () => {
  it('finds both extrema without spreading all the coordinates', () => {
    const points = Array.from({ length: 200000 }, (_, i): [number, number] => [
      i - 50000,
      -(i % 7),
    ]);
    const expected = { x: -50000, y: -6, width: 199999, height: 6 };
    expect(polylineBox(points)).toEqual(expected);
    expect(polygonBox(points)).toEqual(expected);
  });

  it('keeps zero extents for repeated points', () => {
    expect(
      polylineBox([
        [5, -2],
        [5, -2],
      ]),
    ).toEqual({
      x: 5,
      y: -2,
      width: 0,
      height: 0,
    });
  });
});
