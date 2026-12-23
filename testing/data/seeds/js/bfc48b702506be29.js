function foo(x) {
  return x / -7;
}

__native_PrepareFunctionForOptimization(foo);
foo(7);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-Infinity, 1/foo(0));
