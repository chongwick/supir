function trigger(cond) {
  let o = {};
  let mul = (cond ? 1 : 0x80000000) | 0;
  print(mul);
  let idx = (mul * 2) | 0;
  print(idx);
  o[0] = 1.1;
  if (cond) o[1] = 2.2;
  return o[idx];
}

__native_PrepareFunctionForOptimization(trigger);
trigger(true);
trigger(false);
__native_OptimizeMaglevOnNextCall(trigger);
trigger(false);
