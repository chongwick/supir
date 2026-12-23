function foo()
{
    return 1 in [0];
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
assertOptimized(foo);
