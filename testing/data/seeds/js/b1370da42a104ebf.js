function foo(x) {
  return x + 0;
}

__native_PrepareFunctionForOptimization(foo);
foo(42);
__native_OptimizeMaglevOnNextCall(foo);
foo(42);
assertEquals(foo("4"), "40");
