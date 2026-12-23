function foo() {
  let a = new Int32Array(100);
  return Math.round(a.length);
}
__native_PrepareFunctionForOptimization(foo);
assertEquals(100, foo());

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(100, foo());
