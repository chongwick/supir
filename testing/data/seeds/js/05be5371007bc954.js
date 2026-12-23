function f() {
  f[0 + ''];
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeMaglevOnNextCall(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
