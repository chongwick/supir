async function f(a, b) {
  let x = 0xfffffffff;
  if (b == 5) {
    x = 0xffffffff1;
  }
  let y = Math.max(0xffffffff2, x);
  return BigInt.asUintN(1, y);
};

__native_PrepareFunctionForOptimization(f);
assertThrowsAsync(f(1, 2), TypeError);
__native_OptimizeFunctionOnNextCall(f);
assertThrowsAsync(f(1, 2), TypeError);
if (__native_Is64Bit()) assertUnoptimized(f);
__native_PrepareFunctionForOptimization(f);
assertThrowsAsync(f(1, 2), TypeError);
__native_OptimizeFunctionOnNextCall(f);
assertThrowsAsync(f(1, 2), TypeError);
assertOptimized(f);
