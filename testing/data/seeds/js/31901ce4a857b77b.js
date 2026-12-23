function foo(i, deopt = false) {
    if (i == 0) {
        if (deopt) {
            // Trigger an eager deopt.
            __native__DeoptimizeNow();
        }
    } else {
        foo(i - 1, deopt);
    }
}
__native_PrepareFunctionForOptimization(foo);

__native_PrepareFunctionForOptimization(foo);
foo(10);
foo(10);
__native_OptimizeFunctionOnNextCall(foo);
foo(10);

assertOptimized(foo);

foo(10, true);

assertUnoptimized(foo);
