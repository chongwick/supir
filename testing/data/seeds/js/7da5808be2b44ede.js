function foo() {
  return Math.sqrt(2.6415) ? 88 : 99;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(88, foo());
assertEquals(88, foo());
__native_OptimizeFunctionOnNextCall(foo)
assertEquals(88, foo());
