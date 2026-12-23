let obj = {
  x: 0,
  y: {
    x: 4e14,
    y: 4
  }
};
function f() {
  obj.x;
}
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
