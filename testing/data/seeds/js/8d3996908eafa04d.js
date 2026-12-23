function f() {
  for (let i = 0; i < 10; i++) {
  }
}
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
