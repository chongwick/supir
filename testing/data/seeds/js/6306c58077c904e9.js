function foo() {
  x ** -9 === '';
};
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
try { foo() } catch(_) {};
