class TestObject {
  constructor(ix) {
    this.ix = ix;
  }
};

const objectCount = 1 << 21;
const objects = new Array(objectCount);
for (let i = 0; i < objectCount; ++i) {
  objects[i] = new TestObject(i);
}

const w = new WeakMap();

for (let i = 0; i < objectCount; ++i) {
  w.set(objects[i], i);
}

for (let i = 0; i < objectCount; ++i) {
  assertEquals(i, w.get(objects[i]));
}
