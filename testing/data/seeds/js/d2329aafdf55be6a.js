function getAt() {
  return Array.prototype.at;
}
function f(a) {
  a[0];
  return getAt().call(a, -6);
}

__native_PrepareFunctionForOptimization(getAt);
__native_PrepareFunctionForOptimization(f);
f([]);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(undefined, f([]));
