function f(scale) {
  var arr = {a: 1.1};

  for (var i = 0; i < 2; i++) {
    arr[2 * scale] = 0;
  }
};
__native_PrepareFunctionForOptimization(f);
f({});
f({});
__native_OptimizeFunctionOnNextCall(f);
f(1004);
