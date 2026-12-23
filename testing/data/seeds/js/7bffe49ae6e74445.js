var a = 1;

function foo(x) {
  a = Math.fround(x + 1);
};
__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
foo(1.3);
