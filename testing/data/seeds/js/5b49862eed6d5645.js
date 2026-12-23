__native_RuntimeEvaluateREPL('let y = 42;');

__native_RuntimeEvaluateREPL('function foo() { return y; }');

__native_PrepareFunctionForOptimization(foo);
foo();

// This will assert that the value initialization was tracked correctly.
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo());
assertOptimized(foo);
