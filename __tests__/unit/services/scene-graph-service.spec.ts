import {
  Canvas,
  Circle,
  Fragment,
  Group,
  runtime,
} from '../../../packages/g/src';
import { Renderer as SVGRenderer } from '../../../packages/g-svg/src';

const createCanvas = () => {
  const $container = document.createElement('div');
  document.body.appendChild($container);
  return new Canvas({
    container: $container,
    width: 100,
    height: 100,
    renderer: new SVGRenderer(),
  });
};

const sync = (canvas: Canvas) =>
  runtime.sceneGraphService.syncHierarchy(canvas.getRoot());

// Nodes in a canvas still marked for syncHierarchy: it clears every mark it walks past.
const marked = (canvas: Canvas): number => {
  const count = (node: any): number =>
    (node.transformable?.subtreeDirtyFlag ||
    node.transformable?.descendantDirtyFlag
      ? 1
      : 0) +
    node.childNodes.reduce((sum: number, child: any) => sum + count(child), 0);
  return count(canvas.getRoot());
};

// Read the fields syncHierarchy writes: getPosition() would recompute a stale transform itself.
const synced = (node: Circle | Group) => {
  const { dirtyFlag, localDirtyFlag, worldTransform } = node.transformable;
  return {
    dirty: dirtyFlag || localDirtyFlag,
    position: Array.from(worldTransform.slice(12, 14)),
  };
};

describe('SceneGraphService dirty transforms', () => {
  let canvas1: Canvas;
  let canvas2: Canvas;

  beforeEach(async () => {
    canvas1 = createCanvas();
    canvas2 = createCanvas();
    await Promise.all([canvas1.ready, canvas2.ready]);
    sync(canvas1);
    sync(canvas2);
  });

  afterEach(() => {
    canvas1.destroy();
    canvas2.destroy();
  });

  it('should sync a subtree moved while detached once it is appended', () => {
    const group = new Group();
    const circle = new Circle({ style: { r: 10 } });
    group.appendChild(circle);
    group.setPosition(10, 20);
    circle.setLocalPosition(5, 5);
    expect(marked(canvas1)).toBe(0);

    canvas1.appendChild(group);
    sync(canvas1);

    expect(synced(group)).toEqual({ dirty: false, position: [10, 20] });
    expect(synced(circle)).toEqual({ dirty: false, position: [15, 25] });
    expect(marked(canvas1)).toBe(0);
  });

  it('should update nested children when an ancestor moves', () => {
    const outer = new Group();
    const inner = new Group();
    const circle = new Circle({ style: { r: 10 } });
    outer.appendChild(inner);
    inner.appendChild(circle);
    canvas1.appendChild(outer);
    sync(canvas1);

    outer.setPosition(30, 40);
    // dirty too, under a dirty ancestor
    circle.setLocalPosition(1, 2);
    sync(canvas1);

    expect(synced(inner)).toEqual({ dirty: false, position: [30, 40] });
    expect(synced(circle)).toEqual({ dirty: false, position: [31, 42] });
  });

  it('should update children of a node read before the sync', () => {
    const outer = new Group();
    const inner = new Group();
    const circle = new Circle({ style: { r: 10 } });
    outer.appendChild(inner);
    inner.appendChild(circle);
    canvas1.appendChild(outer);
    sync(canvas1);

    outer.setPosition(30, 40);
    // getWorldTransform() recomputes outer and inner on demand and clears their dirty flags
    inner.getPosition();
    sync(canvas1);

    expect(synced(circle)).toEqual({ dirty: false, position: [30, 40] });
  });

  it('should update nodes a fragment inserted when one was read before the sync', () => {
    const fragment = new Fragment();
    const group = new Group();
    const circle1 = new Circle({ style: { r: 10 } });
    const circle2 = new Circle({ style: { r: 10 } });
    // built inside the fragment, so nothing is marked until the fragment is appended
    fragment.appendChild(group);
    group.appendChild(circle1);
    group.appendChild(circle2);
    group.setLocalPosition(30, 40);
    circle2.setLocalPosition(5, 5);

    // the fragment's children move under the root; the fragment itself is not in the tree
    canvas1.appendChild(fragment);
    // getWorldTransform() recomputes group and circle1 on demand and clears their dirty flags
    circle1.getPosition();
    sync(canvas1);

    expect(synced(circle2)).toEqual({ dirty: false, position: [35, 45] });
  });

  it('should drop a node removed from its canvas', () => {
    const circle = new Circle({ style: { r: 10 } });
    canvas1.appendChild(circle);
    sync(canvas1);

    circle.setPosition(10, 10);
    // the circle and the root above it
    expect(marked(canvas1)).toBe(2);
    canvas1.removeChild(circle);
    sync(canvas1);

    expect(marked(canvas1)).toBe(0);
  });

  it('should leave a node moved to another canvas to that canvas', () => {
    const circle = new Circle({ style: { r: 10 } });
    canvas1.appendChild(circle);
    sync(canvas1);

    circle.setPosition(10, 10);
    canvas2.appendChild(circle);
    sync(canvas1);
    expect(marked(canvas1)).toBe(0);

    sync(canvas2);
    expect(synced(circle)).toEqual({ dirty: false, position: [10, 10] });
    expect(marked(canvas2)).toBe(0);
  });
});
