function foo() {
  // --no-use-ic guarantees a soft deopt here, so the allocation goes
  // to deopt-info.
  return [NaN,, NaN];
}

__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);

// When accessing the hole, we get an undefined.
assertEquals(foo()[1], undefined);
// We deopt.
assertFalse(isOptimized(foo));
