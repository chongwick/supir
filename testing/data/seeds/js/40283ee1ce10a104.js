function f() {
  var o = {};
  o["<abc>"] = 123;
}

__native_PrepareFunctionForOptimization(f);
f();
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
assertOptimized(f);
