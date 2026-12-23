function cmp(a, b) {
  try {
    return a - b;
  } catch(e) {}
}

function f() {
  return [3, 1].sort(cmp);
}

__native_PrepareFunctionForOptimization(cmp);
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
