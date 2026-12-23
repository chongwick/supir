function foo(x) {
  let y = ~x;
  return 0 >>((y << y) / y);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo());
