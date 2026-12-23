function f() {
  let a = arguments[0] + 1;
  a.__proto__ = a;
}
__native_PrepareFunctionForOptimization(f);
f(1);
__native_OptimizeFunctionOnNextCall(f);
f(1);
