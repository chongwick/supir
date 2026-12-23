function foo(v1) {
  let v2 = v1 >>> 0;
  return Math.min(v2, v2);
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
