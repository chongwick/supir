function Fn(n, a) {
  if (n) {
    a = -2
  }
  const t = n * a;
  const o = (t >>> 0) + 4294967296;
  return o == 2147483648;
}

__native_PrepareFunctionForOptimization(Fn);
Fn(1, 0);

__native_OptimizeFunctionOnNextCall(Fn);
Fn(1, 0);
