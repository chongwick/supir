var undetectable = __native_GetUndetectable();

function foo(a) {
  const o = a ? foo : undetectable;
  return typeof o === 'function';
};
__native_PrepareFunctionForOptimization(foo);
assertFalse(foo(false));
assertFalse(foo(false));
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo(false));
