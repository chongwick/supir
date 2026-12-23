var global = 3;
function f(a) {
  // This will trigger a deopt since global was previously a SMI, with the
  // accumulator holding an unboxed double which needs materialized.
  global = Math.sqrt(a);
}
__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f(0.25);
assertEquals(0.5, global);
