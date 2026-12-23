function g() {
  this.x = this;
}

function f() {
  return new g();
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
