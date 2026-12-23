function h() {}

function f() {
  var a = null;
  h(a = arguments);
};
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
