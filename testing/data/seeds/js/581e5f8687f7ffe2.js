function foo() {
  return "fooed";
}

__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("fooed", foo());
assertOptimized(foo);

function bar() {
  return "bared";
}

__native_PrepareFunctionForOptimization(bar);
assertEquals("bared", bar());
__native_OptimizeFunctionOnNextCall(bar);
assertEquals("bared", bar());
assertOptimized(bar);
