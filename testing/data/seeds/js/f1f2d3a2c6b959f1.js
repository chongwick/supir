function foo(x) {
  return (x | 0) / 1;
}

__native_PrepareFunctionForOptimization(foo);
foo(42.2);
__native_OptimizeMaglevOnNextCall(foo);
foo(2147483648);
