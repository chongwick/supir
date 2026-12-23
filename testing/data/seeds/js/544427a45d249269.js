function outer() {
  const x = 1;
  function inner() {
    return x;
  }
  __native_PrepareFunctionForOptimization(inner);
  inner();
  __native_OptimizeFunctionOnNextCall(inner);
  inner();
}

outer();
