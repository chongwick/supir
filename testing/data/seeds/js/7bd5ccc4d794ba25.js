const s = createUncachedExternalString("hello world!");

function foo(a) {
  return a + s;
}

__native_PrepareFunctionForOptimization(foo);
foo("x");
__native_OptimizeFunctionOnNextCall(foo, "concurrent");
foo("x");
__native_WaitForBackgroundOptimization();
