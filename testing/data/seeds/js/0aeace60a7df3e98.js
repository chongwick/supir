function optimized() {
  return unoptimized.apply(null, arguments);
}
__native_PrepareFunctionForOptimization(optimized);

// It's not crucial that this is unoptimized.
function unoptimized() {
  with ({}) {
    return optimized.arguments;
  }
}

for (var i = 0; i < 5; ++i) {
  assertEquals(3, optimized(1, 2, 3).length);
}
__native_OptimizeFunctionOnNextCall(optimized);
assertEquals(3, optimized(1, 2, 3).length);
