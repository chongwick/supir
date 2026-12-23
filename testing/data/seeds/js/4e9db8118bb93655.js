function foo(x) {
  return x / -1;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(-8, foo(8));
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(-Infinity, 1/foo(0));
