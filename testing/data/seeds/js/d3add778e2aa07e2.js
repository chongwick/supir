function g() {
  this.x = {};
}

function f() {
  new g();
};
__native_PrepareFunctionForOptimization(f);
function deopt(x) {
  __native_DeoptimizeFunction(f);
}

f();
f();
__native_OptimizeFunctionOnNextCall(f);
Object.prototype.__defineSetter__('x', deopt);
f();
