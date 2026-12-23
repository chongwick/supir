function foo() {
  return [5.35, /* hole */, 3.35];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals([5.35,,3.35], foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals([5.35,,3.35], foo());
