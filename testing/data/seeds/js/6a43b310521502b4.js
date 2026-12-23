function noop() {}
__native_DisableEagerInlining(noop);

// Once {noop} is inlined, the second store reuses the backing store made
// writable by the first.
function swapCow(i, j) {
  let a = [10, 20, 30, 40];
  let tmp = a[i];
  a[i] = a[j];
  noop();
  a[j] = tmp;
  return a;
}

__native_PrepareFunctionForOptimization(noop);
__native_PrepareFunctionForOptimization(swapCow);
assertEquals([20, 10, 30, 40], swapCow(0, 1));
assertEquals([10, 20, 40, 30], swapCow(2, 3));
__native_OptimizeMaglevOnNextCall(swapCow);
assertEquals([40, 20, 30, 10], swapCow(0, 3));
assertEquals([10, 30, 20, 40], swapCow(1, 2));
assertOptimized(swapCow);
