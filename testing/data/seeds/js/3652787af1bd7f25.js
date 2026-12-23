function foo() {
  Math.random();
  new Function("");
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
