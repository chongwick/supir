Object.prototype.__defineGetter__(0, () => 42);

function foo(x) {
  return ![, x][0];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(false, foo("abc"));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(false, foo("abc"));
