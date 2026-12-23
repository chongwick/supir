function f(foo) { return foo.bar(); }

__native_PrepareFunctionForOptimization(f);

var o = {};
o.__proto__ = { __proto__: { bar: function() { return 1; } } };

assertEquals(1, f(o));
assertEquals(1, f(o));

__native_DisableOptimizationFinalization();
__native_OptimizeFunctionOnNextCall(f, "concurrent");
// Kick off recompilation.
assertEquals(1, f(o));
// Change the prototype chain after compile graph has been created.
__native_WaitForBackgroundOptimization();
o.__proto__.__proto__ = { bar: function() { return 2; } };
assertUnoptimized(f);
__native_FinalizeOptimization();
// Optimization failed due to map dependency.
assertUnoptimized(f);
assertEquals(2, f(o));
// Clear type info for stress runs.
__native_ClearFunctionFeedback(f);
