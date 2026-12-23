function g(b) {
  const _ = Object.getOwnPropertyDescriptors(g);
  // for (const _ of b) {}
}

function f(...a) {
  g(a);
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(g);
f([]);
__native_OptimizeFunctionOnNextCall(f);
f([]);
