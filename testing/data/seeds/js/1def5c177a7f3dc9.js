var v = false;
function f(p) {
  return 0 == (p ? v : null);
}
__native_PrepareFunctionForOptimization(f);
f(true);

__native_OptimizeMaglevOnNextCall(f);
assertFalse(f(false));
