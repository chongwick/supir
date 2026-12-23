var b = false;

function foo(x) {
  return 0 == (x ? b : null);
}

__native_PrepareFunctionForOptimization(foo);
foo(true);
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo());
