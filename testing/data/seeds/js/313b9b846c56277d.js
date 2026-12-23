function bar() {
  return typeof bar;
}

__native_PrepareFunctionForOptimization(bar);
assertEquals('function', bar());

__native_OptimizeFunctionOnNextCall(bar);
assertEquals('function', bar());
assertOptimized(bar);
