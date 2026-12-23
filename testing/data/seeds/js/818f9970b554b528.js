function foo(a, b, cond) {
  if (cond) {
    a === b;
  }
}
__native_PrepareFunctionForOptimization(foo);
foo("a", "b", 1); // String feedback for the ===.

function test(cond) {
  let big = 10000000000;
  const big2 = big | 0; // Truncates to int32
  return foo(big2, big2, cond);
}
__native_PrepareFunctionForOptimization(test);
test(0);
__native_OptimizeMaglevOnNextCall(test);
test(1);
