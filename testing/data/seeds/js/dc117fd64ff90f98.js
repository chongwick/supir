var v = {};

function foo() {
  v[0] = 5;
  v[-0] = 27;
  return v[0];
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(27, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(27, foo());
