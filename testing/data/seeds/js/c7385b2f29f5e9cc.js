function foo(s) {
  s = s + '0123456789012';
  return s.indexOf('0');
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo('0'));
assertEquals(0, foo('0'));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo('0'));
