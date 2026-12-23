function g(a) {
  if (a) return arguments;
  __native_DeoptimizeNow();
  return 23;
}
function f() {
  return g(false);
};
__native_PrepareFunctionForOptimization(f);
assertEquals(23, f());
assertEquals(23, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(23, f());
