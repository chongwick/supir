function foo() {
  Object.getPrototypeOf([]).includes();
};
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
