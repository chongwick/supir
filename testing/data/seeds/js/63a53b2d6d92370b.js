function f() {
  var bound = 0;
  function g() {
    return bound;
  }
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
