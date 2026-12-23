function f() {
  const a = {'x': 5};
  a.x = {};
  Object.freeze(a);
  return Object.is(a.x, 5)
}

__native_PrepareFunctionForOptimization(f);
assertFalse(f());
assertFalse(f());
__native_OptimizeFunctionOnNextCall(f);
assertFalse(f());
assertOptimized(f);
