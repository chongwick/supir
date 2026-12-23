function foo() {
  let a = -536870912n;
  (a++).constructor;
}
__native_PrepareFunctionForOptimization(foo);

foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
