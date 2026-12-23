function f(x) {
  return x + 23;
};
__native_PrepareFunctionForOptimization(f);
function g(x) {
  return f(x) + 42;
};
__native_PrepareFunctionForOptimization(g);
assertEquals(23, f(0));
assertEquals(24, f(1));
assertEquals(67, g(2));
assertEquals(68, g(3));

// Optimize {g} with Crankshaft, causing {f} to be inlined.
__native_OptimizeFunctionOnNextCall(g);
assertEquals(65, g(0));

// Optimize {f} with Turbofan, after it has been inlined.
__native_OptimizeFunctionOnNextCall(f);
assertEquals(23, f(0));
