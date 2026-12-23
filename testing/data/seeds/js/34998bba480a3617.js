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
// Kick off recompilation.
assertEquals(0.5, f1(arr, 0));
__native_WaitForBackgroundOptimization();
// Invalidate current initial object map.
Object.prototype[1] = 1.5;
assertEquals(2, f1(arr, 1));
// Not yet optimized since concurrent recompilation is blocked.
assertUnoptimized(f1);
// Sync with background thread to conclude optimization, which does bailout due
// to map dependency, because the compiler read the NoElements protector before
// the store to Object.prototype above.
__native_FinalizeOptimization();
assertUnoptimized(f1);
assertEquals(2, f1(arr, 1));
// Clear type info for stress runs.
__native_ClearFunctionFeedback(f1);
