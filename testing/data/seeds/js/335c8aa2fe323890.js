function get(a, i) {
  return a[i];
}

__native_PrepareFunctionForOptimization(get);
get([1,,3], 0);
get([1,,3], 2);
__native_OptimizeFunctionOnNextCall(get);
get([1,,3], 0);
assertOptimized(get);

// This unrelated change to the Object.prototype should be fine.
Object.prototype.unrelated = 1;
assertOptimized(get);
