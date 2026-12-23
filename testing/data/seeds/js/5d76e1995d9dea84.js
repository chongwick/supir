function foo(x) {
  x = x | 2147483648;
  return Number.parseInt(x + 65535, 8);
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(-72161, foo());
assertEquals(-72161, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-72161, foo());
