function foo(x) {
  var a = x + 1;
  var b = x + 2;
  if (x != 0) {
    if (x > 0 & x < 100) {
      return a;
    }
  }
  return 0;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo(0));
assertEquals(0, foo(0));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(3, foo(2));
