function* get() {
  for (let x of [1,2,3]) {
    yield;
    get = [];
  }
}
__native_PrepareFunctionForOptimization(get);
__native_OptimizeFunctionOnNextCall(get);
get();
