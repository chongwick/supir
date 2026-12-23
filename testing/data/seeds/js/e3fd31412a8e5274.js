function f7() {
  for (let i10 = -2147483648; i10 < 268435441; i10 += 100000) {
  }
}

__native_PrepareFunctionForOptimization(f7);
f7();
__native_OptimizeFunctionOnNextCall(f7);
f7();
