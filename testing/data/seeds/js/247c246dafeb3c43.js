function foo(size) {
  let ta = new Uint8Array(size);
  for (let i = 0; i < ta.length; ++i) {
    ta[ta] = 1;
  }
}
__native_PrepareFunctionForOptimization(foo);

foo(100);

__native_OptimizeMaglevOnNextCall(foo);

foo(100);
