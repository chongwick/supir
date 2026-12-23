for (i in [0, 0]) {
}
function foo() {
  i = 0;
  return i < 0;
};
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
foo();
