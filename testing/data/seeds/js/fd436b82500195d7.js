function foo(x) {
  return x[x];
}

__native_PrepareFunctionForOptimization(foo);
foo("aMszj");

__native_OptimizeFunctionOnNextCall(foo);
foo(Uint8Array);
