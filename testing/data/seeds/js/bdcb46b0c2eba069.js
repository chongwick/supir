function foo(a) {
  if (a.length > 0) {}
}
__native_PrepareFunctionForOptimization(foo);
foo(false);
foo(false);
foo(4);
__native_OptimizeMaglevOnNextCall(foo);
assertThrows(foo);
