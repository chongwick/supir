function foo(index, array) {
  return index in array;
};
__native_PrepareFunctionForOptimization(foo);
let arr = [];
arr.__proto__ = [0];
assertFalse(foo(0, {}));
assertTrue(foo(0, arr));
assertFalse(foo(0, {}));
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(0, arr));
