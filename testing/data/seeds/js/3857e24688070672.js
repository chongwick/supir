var g = () => {};

function f() {
  return new g();
};
__native_PrepareFunctionForOptimization(f);
assertThrows(f);
assertThrows(f);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(f);
