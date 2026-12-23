function foo() {
  let x = 1;
  let y;
  [x] = [, y];
  if (!x ^ y) return 1;
  return 2;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(), 1);
assertEquals(foo(), 1);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(foo(), 1);
