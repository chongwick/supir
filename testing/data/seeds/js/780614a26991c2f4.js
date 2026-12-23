function foo() {
  try {
    new String(Symbol());
  } catch(e) {
    return 42;
  }
}
__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo());
assertEquals(42, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo());
