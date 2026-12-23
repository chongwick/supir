function check(i) {
  function inlined(a) {
    a[2];
  }
  __native_PrepareFunctionForOptimization(inlined);
  inlined([1,,""]);
  inlined([]);
  return i < 2;
}

__native_PrepareFunctionForOptimization(check);

for (let i = 0; check(i); i++) {
  __native_OptimizeFunctionOnNextCall(check);
}
