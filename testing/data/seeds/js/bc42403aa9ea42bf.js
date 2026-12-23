function f() {
  return 42;
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();

assertUnoptimized(f);
