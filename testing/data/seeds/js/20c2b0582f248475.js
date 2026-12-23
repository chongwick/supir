function foo() {
  return Math.atan2(256, -4);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1.5864200554153733, foo());
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(1.5864200554153733, foo());
