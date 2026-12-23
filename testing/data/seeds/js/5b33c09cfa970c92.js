const arr = [];
function getAt() {
  return Array.prototype.at;
}
function f(o) {
  o[0];
  __native_OptimizeFunctionOnNextCall(f);
  return getAt().call(o, undefined);
}
__native_PrepareFunctionForOptimization(getAt);
__native_PrepareFunctionForOptimization(f);
f(arr);
f(arr);
