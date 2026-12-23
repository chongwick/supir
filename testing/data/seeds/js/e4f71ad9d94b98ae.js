function f(obj) {
  var key;
  for (key in obj) { }
  return key === undefined;
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
assertFalse(f({ foo:0 }));
