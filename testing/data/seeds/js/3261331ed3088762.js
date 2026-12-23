function foo(x) {
  (function() {
    x = 1;
  })();
  return arguments[0];
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo(42));
assertEquals(1, foo(42));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo(42));
