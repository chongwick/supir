function foo(dv) {
  try {
    return dv.byteLength;
  } catch (e) {
    return 'exception';
  }
}
__native_PrepareFunctionForOptimization(foo);

let ab = new ArrayBuffer(100);
let dv = new DataView(ab);

assertEquals(100, foo(dv));
assertEquals('exception', foo());

__native_OptimizeFunctionOnNextCall(foo);

assertEquals(100, foo(dv));
assertEquals('exception', foo());
assertOptimized(foo);
