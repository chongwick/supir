function outer() {
  function inner(a, b) {
    for (let i = 0; i < 5; i++) {
      i++;
      Math.min(b, i) >>> 2;
      b = a;
    }
    return outer;
  }
  const result = inner();
  inner(31960, inner);
  return result;
}

__native_PrepareFunctionForOptimization(outer);
outer();
outer();
__native_OptimizeMaglevOnNextCall(outer);
__native_PrepareFunctionForOptimization(outer());
__native_OptimizeFunctionOnNextCall(outer());
outer();
