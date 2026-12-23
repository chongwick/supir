const o = {};

function foo() {
  return o[4294967295];
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo());
assertEquals(undefined, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
