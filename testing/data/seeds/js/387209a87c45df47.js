function foo() {
  return Symbol.toPrimitive++;
};
__native_PrepareFunctionForOptimization(foo);
assertThrows(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(foo);
