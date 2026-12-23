function foo() {
  var x = 1;
  x = undefined;
  while (x--)
    ;
};
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
