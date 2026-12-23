function foo() {
  Array(-1);
};
__native_PrepareFunctionForOptimization(foo);
assertThrows(foo, RangeError);
assertThrows(foo, RangeError);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo, RangeError);
