function f1(a, i) {
  return a[i] + 0.5;
}

__native_PrepareFunctionForOptimization(f1);
var arr = [0.0,,2.5];
assertEquals(0.5, f1(arr, 0));
assertEquals(0.5, f1(arr, 0));

// Optimized code of f1 depends on initial object and array maps.
__native_DisableOptimizationFinalization();
__native_OptimizeFunctionOnNextCall(f1, "concurrent");
// Kick off recompilation. Note that the NoElements protector is read by the
// compiler in the main-thread phase of compilation, i.e., before the store to
// Object.prototype below.
assertEquals(0.5, f1(arr, 0));
// Invalidate current initial object map after compile graph has been created.
__native_WaitForBackgroundOptimization();
Object.prototype[1] = 1.5;
assertEquals(2, f1(arr, 1));
assertUnoptimized(f1);
// Sync with background thread to conclude optimization, which bails out
// due to map dependency.
__native_FinalizeOptimization();
assertUnoptimized(f1);
// Clear type info for stress runs.
__native_ClearFunctionFeedback(f1);
