function f(o) {
  return o.x + o.x;
}

__native_PrepareFunctionForOptimization(f);
f("a");
f(1);
__native_OptimizeMaglevOnNextCall(f);
f(1);
