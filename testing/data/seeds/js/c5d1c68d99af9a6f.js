var arr = [];
function foo() {
  arr[0] = undefined;
}
__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(), undefined);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(foo(), undefined);
