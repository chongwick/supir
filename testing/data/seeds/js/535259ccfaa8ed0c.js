function foo() {
  return [+0, false].indexOf(-(4 / 3));
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
