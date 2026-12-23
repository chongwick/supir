var v = 1;
function foo() {
  return Math.floor(-v / 125);
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(-1, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-1, foo());
