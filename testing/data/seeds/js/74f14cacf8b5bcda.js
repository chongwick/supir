function foo() {
  const arr = new Array(3);
  for (let i = 0; i < 1; i++) {
    arr[i] = i;
  }
  return arr;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals([0,,,], foo());

__native_OptimizeMaglevOnNextCall(foo);
assertEquals([0,,,], foo());
