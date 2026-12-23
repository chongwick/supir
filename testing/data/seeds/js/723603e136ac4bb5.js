function f(name) {
  return /a/.test(name);
}

__native_PrepareFunctionForOptimization(f);
f("a");
f("a");
__native_OptimizeMaglevOnNextCall(f);
f("a");
