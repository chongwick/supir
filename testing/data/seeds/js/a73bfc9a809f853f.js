function f() {
  for (var x = 10; x > 5; x -= 16) {}
}
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
