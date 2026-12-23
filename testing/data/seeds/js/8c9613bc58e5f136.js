function f() {
  for (var i = 0; i < 10; i++) if (i == 5) __native_OptimizeOsr();
  function g() {}
  __native_PrepareFunctionForOptimization(g);
  __native_OptimizeFunctionOnNextCall(g);
  g();
}
__native_PrepareFunctionForOptimization(f);
f();
gc();  // Make sure that ...
gc();  // ... code flushing ...
gc();  // ... clears code ...
gc();  // ... attached to {g}.
__native_PrepareFunctionForOptimization(f);
f();
