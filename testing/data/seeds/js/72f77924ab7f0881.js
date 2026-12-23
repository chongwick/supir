function g(a, b) {
  a = +a;
  if (b) {
    a = undefined;
  }
  print(a);
  return +a;
}

__native_PrepareFunctionForOptimization(g);
g(0);
g(0);
__native_OptimizeFunctionOnNextCall(g);
assertTrue(Number.isNaN(g(0, true)));
