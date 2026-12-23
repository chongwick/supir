function foo(arr) {
  return arr.at(0x40000000);
}

__native_PrepareFunctionForOptimization(foo);
foo([]);
__native_OptimizeMaglevOnNextCall(foo);
foo([]);
