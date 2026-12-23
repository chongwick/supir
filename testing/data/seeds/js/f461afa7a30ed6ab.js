function foo() {
  with ({ value:"fooed" }) { return value; }
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("fooed", foo());
assertOptimized(foo);

function bar() {
  with ({ value:"bared" }) { return value; }
}

__native_PrepareFunctionForOptimization(bar);
assertEquals("bared", bar());
assertEquals("bared", bar());
__native_OptimizeFunctionOnNextCall(bar);
assertEquals("bared", bar());
assertOptimized(bar);
