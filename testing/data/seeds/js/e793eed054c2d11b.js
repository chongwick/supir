const ws = new WeakSet();
function putWeak() {
  ws.add({});
}
putWeak();

let gcs = 0;
const memory = new WebAssembly.Memory({initial: 0});
for (let i = 0; i < 1024; i++) {
  try {
    memory.grow(4);
  } catch (e) {
    // Growing may fail with RangeError on 32-bit platforms or under memory
    // pressure.
    assertInstanceof(e, RangeError);
    break;
  }
  if (__native_GetWeakCollectionSize(ws) === 0) {
    gcs++;
    putWeak();
  }
}

assertTrue(gcs <= 5, `Expected at most 5 GCs, got ${gcs}`);
