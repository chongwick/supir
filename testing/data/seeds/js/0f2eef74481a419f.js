function f() {
  const o = {get: Object};
  Object.defineProperty(Object, 0, o);
};
__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
delete Object.fromEntries;
f();
