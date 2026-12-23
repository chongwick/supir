function foo() {
  return { ['bar']: class {} };
}
__native_PrepareFunctionForOptimization(foo);
assertEquals('bar', foo().bar.name);
assertEquals('bar', foo().bar.name);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals('bar', foo().bar.name);
