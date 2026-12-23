var bar = true;
bar = false;
function foo() {
  return !bar;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(), true);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(foo(), true);
