function foo() {
  var a = new Array(2);
  a[0] = 23.1234;
  a[1] = 25.1234;
  __native_DeoptimizeNow();
  return a[2];
};
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
