function foo(x, deopt) {
  let arr = [1.5, x, 3.5];
  __native_AssertEscapeAnalysisElided(arr);

  if (deopt) {
    x+3; // no feedback ==> unconditional deopt.
    return arr;
  }

  return arr[4];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo(2.5, false));
assertEquals(undefined, foo(2.5, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo(2.5, false));
assertOptimized(foo);

// Triggering deopt.
assertEquals([1.5, 2.5, 3.5], foo(2.5, true));
assertUnoptimized(foo);
