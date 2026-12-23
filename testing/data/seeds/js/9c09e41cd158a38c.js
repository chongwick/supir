function foo(a) {
  a.x = 0;
  if (a.x === 0) a[1] = 0.1;
  a.x = {};
};
__native_PrepareFunctionForOptimization(foo);
foo(new Array(1));
foo(new Array(1));
__native_OptimizeFunctionOnNextCall(foo);
foo(new Array(1));
