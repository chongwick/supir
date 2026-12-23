const v2 = 0[1];
function f() {
  const x = (() => [100.1, v2][1])();
  return Array(x, 219);
}
__native_PrepareFunctionForOptimization(f);
assertEquals(undefined, f()[0]);
assertEquals(undefined, f()[0]);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(undefined, f()[0]);
