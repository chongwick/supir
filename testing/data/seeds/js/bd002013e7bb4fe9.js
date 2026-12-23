function f() {
  for (let i = 1; i < 100; i *= 4) {
  }
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
