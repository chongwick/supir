function f() {
  let [x] = [1n];
  y = x;
  x = 1n - y;
  x = 1n - y;
  y = x;
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
