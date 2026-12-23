var s_uninternalized = "concurrent" + "-skip-finalization";
__native_InternalizeString(s_uninternalized);

function foo() {}

// Make sure %OptimizeFunctionOnNextCall works with a non-internalized
// string parameter.
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo, s_uninternalized)
