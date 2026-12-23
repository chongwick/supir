let undetectable = __native_GetUndetectable();
function foo(a) {
  return !!a.x;
}
var o = { x : undetectable };
__native_PrepareFunctionForOptimization(foo);
assertFalse(foo(o));
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo(o));
