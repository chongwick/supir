const buffer = new ArrayBuffer(64);
const view = new DataView(buffer);

function obj() {
  return {a: 1, b: 2};
}

function loop(n) {
  const o = obj();
  let sum = 0;
  for (let i = 0; i < n; i++) {
    view.setInt32((i % 4) * 4, i * 3, true);
    view.setFloat64(32, i * 1.5, true);
    sum += o.a + o.b;
  }
  return sum;
}
__native_PrepareFunctionForOptimization(loop);
const expected = loop(20);
__native_OptimizeFunctionOnNextCall(loop);
assertEquals(expected, loop(20));

assertEquals(19 * 3, view.getInt32(((19 % 4)) * 4, true));
assertEquals(19 * 1.5, view.getFloat64(32, true));
