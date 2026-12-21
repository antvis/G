import {
  Canvas,
  Circle,
  DisplayObject,
  ElementEvent,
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

// Ids of the targets notifyMutationObservers delivers in its bounds-changed event, in order.
const notify = (canvas: Canvas): string[] => {
  const ids: string[] = [];
  const listener = (e: any) =>
    e.detail.forEach((mutation: any) => ids.push(mutation.target.id));
  canvas.addEventListener(ElementEvent.BOUNDS_CHANGED, listener);
  runtime.sceneGraphService.notifyMutationObservers(canvas);
  canvas.removeEventListener(ElementEvent.BOUNDS_CHANGED, listener);
  return ids;
};

// What the old full walk delivered, read before notify() clears it.
const pending = (canvas: Canvas): string[] => {
  const ids: string[] = [];
  canvas.getRoot().forEach((node: any) => {
    (node.mutations || []).forEach((mutation: any) => {
      if (mutation.type !== 'attributes' || !mutation._boundsChangeData) return;
      if (mutation._boundsChangeData.affectChildren) {
        node.forEach((child: any) => {
          ids.push(child.id);
        });
      } else {
        ids.push(mutation.target.id);
      }
    });
  });
  return ids;
};

// Nodes in a canvas still marked for notifyMutationObservers: it clears every mark it walks past.
const markedForMutations = (canvas: Canvas): number => {
  let count = 0;
  canvas.getRoot().forEach((node: any) => {
    if (node.descendantMutationFlag) count++;
  });
  return count;
};

describe('SceneGraphService pending mutations', () => {
  let canvas1: Canvas;
  let canvas2: Canvas;

  beforeEach(async () => {
    canvas1 = createCanvas();
    canvas2 = createCanvas();
    await Promise.all([canvas1.ready, canvas2.ready]);
    notify(canvas1);
    notify(canvas2);
  });

  afterEach(() => {
    canvas1.destroy();
    canvas2.destroy();
  });

  it('should deliver only the changed nodes, in tree order', () => {
    const groups = [0, 1, 2].map((i) => new Group({ id: `g${i}` }));
    const circles = [0, 1, 2].map(
      (i) => new Circle({ id: `c${i}`, style: { r: 10 } }),
    );
    groups.forEach((group, i) => {
      group.appendChild(circles[i]);
      canvas1.appendChild(group);
    });
    notify(canvas1);
    expect(markedForMutations(canvas1)).toBe(0);

    circles[2].style.r = 20;
    circles[0].style.r = 20;
    const expected = pending(canvas1);

    expect(expected).toEqual(['c0', 'c2']);
    expect(notify(canvas1)).toEqual(expected);
    expect(markedForMutations(canvas1)).toBe(0);
    expect(notify(canvas1)).toEqual([]);
  });

  it('should not read the nodes of a branch with no pending mutation', () => {
    const clean = new Group({ id: 'clean' });
    const leaf = new Circle({ id: 'leaf', style: { r: 10 } });
    const changed = new Circle({ id: 'changed', style: { r: 10 } });
    clean.appendChild(leaf);
    canvas1.appendChild(clean);
    canvas1.appendChild(changed);
    notify(canvas1);

    // a full walk reads every node's pending mutations, the clean leaf's included
    let reads = 0;
    Object.defineProperty(leaf, 'mutations', {
      configurable: true,
      get: () => {
        reads++;
        return undefined;
      },
      set: () => {},
    });
    changed.style.r = 20;

    expect(notify(canvas1)).toEqual(['changed']);
    expect(reads).toBe(0);
  });

  it('should deliver a moved group for each node under it', () => {
    const group = new Group({ id: 'g' });
    group.appendChild(new Circle({ id: 'c', style: { r: 10 } }));
    canvas1.appendChild(group);
    notify(canvas1);

    group.setPosition(10, 10);
    const expected = pending(canvas1);

    expect(expected).toEqual(['g', 'c']);
    expect(notify(canvas1)).toEqual(expected);
  });

  it('should deliver a change made while detached once the node is appended', () => {
    const group = new Group({ id: 'g' });
    const circle = new Circle({ id: 'c', style: { r: 10 } });
    group.appendChild(circle);
    circle.style.r = 20;
    canvas1.appendChild(group);
    const expected = pending(canvas1);

    expect(expected).toContain('c');
    expect(notify(canvas1)).toEqual(expected);
    expect(markedForMutations(canvas1)).toBe(0);
  });

  it('should deliver a change made inside a fragment once the fragment is appended', () => {
    const fragment = new Fragment();
    const group = new Group({ id: 'g' });
    const circle = new Circle({ id: 'c', style: { r: 10 } });
    fragment.appendChild(group);
    group.appendChild(circle);
    circle.style.r = 20;
    // appending a fragment marks transforms but records no mutation of its own
    canvas1.appendChild(fragment);
    const expected = pending(canvas1);

    expect(expected).toContain('c');
    expect(notify(canvas1)).toEqual(expected);
    expect(markedForMutations(canvas1)).toBe(0);
  });

  it('should leave a node moved to another canvas to that canvas', () => {
    const circle = new Circle({ id: 'c', style: { r: 10 } });
    canvas1.appendChild(circle);
    notify(canvas1);

    circle.style.r = 20;
    canvas2.appendChild(circle);

    expect(notify(canvas1)).toEqual([]);
    const expected = pending(canvas2);
    expect(expected).toContain('c');
    expect(notify(canvas2)).toEqual(expected);
  });

  it('should deliver what the full walk delivered over random scene changes', () => {
    // mulberry32: a seeded generator, so a failure replays
    let seed = 2285;
    const random = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const pick = <T>(items: T[]): T =>
      items[Math.floor(random() * items.length)];

    const groups = Array.from(
      { length: 12 },
      (_, i) => new Group({ id: `g${i}` }),
    );
    const circles = Array.from(
      { length: 24 },
      (_, i) => new Circle({ id: `c${i}`, style: { r: 10 } }),
    );
    const nodes: DisplayObject[] = [...groups, ...circles];
    const containers = () => [canvas1.getRoot(), canvas2.getRoot(), ...groups];
    const appendTo = (parent: DisplayObject, child: DisplayObject) => {
      // a node can't go under itself
      if (parent === child || child.contains(parent)) return;
      // detach first: the SVG renderer can't reorder a reparented node's never-rendered siblings
      child.remove(false);
      parent.appendChild(child);
    };

    for (let step = 0; step < 2000; step++) {
      const op = random();
      if (op < 0.3) {
        appendTo(pick(containers()), pick(nodes));
      } else if (op < 0.4) {
        pick(nodes).remove(false);
      } else if (op < 0.6) {
        pick(nodes).setPosition(random() * 100, random() * 100);
      } else if (op < 0.8) {
        pick(circles).style.r = 1 + Math.floor(random() * 20);
      } else if (op < 0.9) {
        const fragment = new Fragment();
        const inserted = [pick(nodes), pick(nodes)];
        inserted.forEach((node) => appendTo(fragment as any, node));
        if (random() < 0.5)
          pick(circles).style.r = 1 + Math.floor(random() * 20);
        const parent = pick(containers());
        if (
          !inserted.some((node) => node === parent || node.contains(parent))
        ) {
          parent.appendChild(fragment);
        }
      } else {
        [canvas1, canvas2].forEach((canvas) => {
          const expected = pending(canvas);
          expect(notify(canvas)).toEqual(expected);
          expect(markedForMutations(canvas)).toBe(0);
        });
      }
    }
  });
});
