function foo(a, b) {
  return a == b;
}

__native_PrepareFunctionForOptimization(foo);
assertTrue(foo(1, true));

__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(1, true));
assertFalse(foo(0, true));
assertOptimized(foo);

// Passing non-boolean non-number to {foo} will make it deopt.
assertTrue(foo());
assertUnoptimized(foo);
