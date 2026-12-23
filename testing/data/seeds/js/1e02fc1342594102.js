function bar(x) {
  x = (x|0) * 2**52;
  x = Math.min(Math.max(x, 0), 2**52);
  return (x + x)|0;
}

__native_PrepareFunctionForOptimization(bar);
assertEquals(0, bar(0));
__native_OptimizeFunctionOnNextCall(bar);

function foo() {
  return bar(1);
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo());
