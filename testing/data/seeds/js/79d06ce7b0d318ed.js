function foo() {
  return { 0: {}, x: {} };
};
__native_PrepareFunctionForOptimization(foo);
var ref = foo();
assertEquals(ref, foo());
assertEquals(ref, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(ref, foo());
