var array = [[]];
function foo() {
  const x = array[0];
  const y = [][0];
  return x == y;
}
__native_PrepareFunctionForOptimization(foo);
assertFalse(foo());
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo());
