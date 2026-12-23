function f() {
  return [, {}];
};
__native_PrepareFunctionForOptimization(f);
assertEquals([, {}], f());
assertEquals([, {}], f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals([, {}], f());
gc();

function g() {
  return [[, 1.5], {}];
};
__native_PrepareFunctionForOptimization(g);
assertEquals([[, 1.5], {}], g());
assertEquals([[, 1.5], {}], g());
__native_OptimizeFunctionOnNextCall(g);
assertEquals([[, 1.5], {}], g());
gc();
