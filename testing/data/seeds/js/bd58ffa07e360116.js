global = 1;

function boom(value) {
  return global;
}

__native_PrepareFunctionForOptimization(boom);
assertEquals(1, boom());
assertEquals(1, boom());
__native_DisableOptimizationFinalization();
__native_OptimizeFunctionOnNextCall(boom, "concurrent");
assertEquals(1, boom());

__native_WaitForBackgroundOptimization();
this.__defineGetter__("global", () => 42);
__native_FinalizeOptimization();

// boom should be deoptimized because the global property cell has changed.
assertUnoptimized(boom);

assertEquals(42, boom());
