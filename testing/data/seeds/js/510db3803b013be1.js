function victim(x, a) {
  let shl_amt = Math.clz32(0) * 2; // 64
  let shr_amt = (Math.clz32(0) * -1) | 0; // -32 (0xFFFFFFE0)
  let shl = x << shl_amt;
  let shr = x >>> shr_amt;
  return shl | shr | a | 0;
}

__native_PrepareFunctionForOptimization(victim);
victim(1, 2);
__native_OptimizeFunctionOnNextCall(victim);
victim(1, 2);
