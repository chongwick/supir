function foo(a) {
  a += 1;
  a += 1;
  return a;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1073741825, foo(1073741823));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo());
