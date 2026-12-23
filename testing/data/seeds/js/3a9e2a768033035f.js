let ab = new ArrayBuffer(8);
let view = new DataView(ab);

function foo(dv) {
  let len = dv.byteLength;
  dv.getFloat64(0);
  return len;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(8, foo(view));
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(8, foo(view));
