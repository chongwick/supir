function C() { return this };
function foo() {
  return new C() instanceof function(){};
}
__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(foo);
assertFalse(foo());
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo());
