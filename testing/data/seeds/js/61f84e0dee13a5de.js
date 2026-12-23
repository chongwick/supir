function opt() {
  const array = [-1, 1];
  array.shift();
}

__native_PrepareFunctionForOptimization(opt);
opt();
opt();
__native_OptimizeFunctionOnNextCall(opt);
opt();
opt();
