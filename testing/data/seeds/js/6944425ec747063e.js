function f0(v7) {
  var v8 = v7();
  if (v8.next) {
    v8.next();
  }
}
__native_PrepareFunctionForOptimization(f0);

f0(function () { return {} });
f0(function *() {});
__native_OptimizeMaglevOnNextCall(f0);
f0(function () { return {} });
