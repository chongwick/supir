function foo(x) {
  return {['p']: 0, x};
};
__native_PrepareFunctionForOptimization(foo);
foo();
var a = {['p']: ''};
__native_OptimizeFunctionOnNextCall(foo);
foo();
