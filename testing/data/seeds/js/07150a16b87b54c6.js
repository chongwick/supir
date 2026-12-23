let ta = new Uint32Array(10);

ta.__defineSetter__('length', function () {});

function foo() {
  return ta.length;
}
__native_PrepareFunctionForOptimization(foo);

assertEquals(undefined, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
assertOptimized(foo);
