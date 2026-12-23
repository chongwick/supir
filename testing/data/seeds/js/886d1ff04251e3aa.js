function foo(dv) {
  return dv.byteLength;
}
__native_PrepareFunctionForOptimization(foo);

let ab = new ArrayBuffer(100);
let dv = new DataView(ab);

assertEquals(100, foo(dv));

__native_OptimizeFunctionOnNextCall(foo);

assertEquals(100, foo(dv));
assertOptimized(foo);
