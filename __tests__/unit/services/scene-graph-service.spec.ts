import { Canvas, Circle, Group, runtime } from '../../../packages/g/src';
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

// The queue is private: read it to check what a canvas still holds.
const queued = (canvas: Canvas): number =>
  (runtime.sceneGraphService as any).pendingTransformNodes.get(canvas.document)
    ?.size ?? 0;

// Read the fields syncHierarchy writes: getPosition() would recompute a stale transform itself.
const synced = (node: Circle | Group) => {
  const { dirtyFlag, localDirtyFlag, worldTransform } = node.transformable;
  return {
    dirty: dirtyFlag || localDirtyFlag,
    position: Array.from(worldTransform.slice(12, 14)),
  };
};

describe('SceneGraphService transform queue', () => {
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
    expect(queued(canvas1)).toBe(0);

    canvas1.appendChild(group);
    sync(canvas1);

    expect(synced(group)).toEqual({ dirty: false, position: [10, 20] });
    expect(synced(circle)).toEqual({ dirty: false, position: [15, 25] });
    expect(queued(canvas1)).toBe(0);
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
    // queued too, under a queued ancestor
    circle.setLocalPosition(1, 2);
    sync(canvas1);

    expect(synced(inner)).toEqual({ dirty: false, position: [30, 40] });
    expect(synced(circle)).toEqual({ dirty: false, position: [31, 42] });
  });

  it('should drop a node removed from its canvas', () => {
    const circle = new Circle({ style: { r: 10 } });
    canvas1.appendChild(circle);
    sync(canvas1);

    circle.setPosition(10, 10);
    expect(queued(canvas1)).toBe(1);
    canvas1.removeChild(circle);
    sync(canvas1);

    expect(queued(canvas1)).toBe(0);
  });

  it('should leave a node moved to another canvas to that canvas', () => {
    const circle = new Circle({ style: { r: 10 } });
    canvas1.appendChild(circle);
    sync(canvas1);

    circle.setPosition(10, 10);
    canvas2.appendChild(circle);
    sync(canvas1);
    expect(queued(canvas1)).toBe(0);

    sync(canvas2);
    expect(synced(circle)).toEqual({ dirty: false, position: [10, 10] });
    expect(queued(canvas2)).toBe(0);
  });
});
