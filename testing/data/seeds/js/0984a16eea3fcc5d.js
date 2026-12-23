function foo() {
  var arr = new Float16Array(1);
  arr[0] = undefined;
  return arr[0];
}

__native_PrepareFunctionForOptimization(foo)
foo();
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(isNaN(foo()));
