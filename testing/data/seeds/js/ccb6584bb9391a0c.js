function foo(a) {
  a[292755462] = new Object();
};
__native_PrepareFunctionForOptimization(foo);
foo(new Array(5));
foo(new Array(5));
__native_OptimizeFunctionOnNextCall(foo);
foo(new Array(10));
