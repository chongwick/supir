function f() {
  var e = [0];
  Object.preventExtensions(e);
  for (var i = 0; i < 4; i++) e.shift();
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
