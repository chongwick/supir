function b() {
}
function f() {
  b.apply(this, arguments);
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();
