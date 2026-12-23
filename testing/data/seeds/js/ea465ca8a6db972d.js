function foo(b) {
  let arr = [0.5, 1.5, /* hole */, 2.5];
  // Turboshaft's Late Load Elimination will replace the following load by a NaN
  // hole constant.
  let val = arr[2];
  if (b) {
    // The NaN-hole constant will flow into the frame state here.
    __native_DeoptimizeNow();
  }
  // After deopt, {val} should be undefined rather than NaN.
  return val;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo(false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(false));
assertEquals(undefined, foo(true));
