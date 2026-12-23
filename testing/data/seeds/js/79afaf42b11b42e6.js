function check_undetectable(x) {
  let r = x == null;
  if (x == null) return 17;
  return r;
};

__native_PrepareFunctionForOptimization(check_undetectable);
assertEquals(false, check_undetectable(42));
__native_OptimizeFunctionOnNextCall(check_undetectable);
assertEquals(false, check_undetectable(42));
assertOptimized(check_undetectable);
var undetectable = __native_GetUndetectable();
// Should deoptimize because of invalidated NoUndetectableObjects protector.
assertUnoptimized(check_undetectable);
assertEquals(17, check_undetectable(undetectable));
__native_OptimizeFunctionOnNextCall(check_undetectable);
assertEquals(17, check_undetectable(__native_GetUndetectable()));
assertOptimized(check_undetectable);
