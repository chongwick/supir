function foo() {
  function bar() {};
  __native_PrepareFunctionForOptimization(bar);
  return bar;
}

// Mark bar's shared function info for tier-up
// (but don't optimize).
;
__native_PrepareFunctionForOptimization(foo);
var bar = foo();
__native_OptimizeFunctionOnNextCall(bar);

// Avoid flushing foo (and thereby making bar's shared function info
// dead) by marking it to be optimized.
__native_OptimizeFunctionOnNextCall(foo);

// Throw away the JSFunction we have for bar and GC until its code has
// been flushed.
bar = null;
for (var i = 0; i < 6; i++) {
  gc();
}

// Now create a new JSFunction from bar's shared function info and call it,
// we should not optimize without recompiling the baseline code.
foo()();
