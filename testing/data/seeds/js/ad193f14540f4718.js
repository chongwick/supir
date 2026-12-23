var a = [];
Object.freeze(a);
function foo() {
  return a.length;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo());
assertEquals(0, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(0, foo());
