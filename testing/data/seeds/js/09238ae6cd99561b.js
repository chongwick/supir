function f(args) {
  eval();
  return arguments[0];
}
__native_PrepareFunctionForOptimization(f);
function g() {
  return f(1);
}
__native_PrepareFunctionForOptimization(g);
assertEquals(1, g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals(1, g());
