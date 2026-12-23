function foo(x) {
    const y = x == 42;
    () => {y};
    if (y) { Object(); }
    [!!y];
    return y;
}

__native_PrepareFunctionForOptimization(foo);
foo(42); foo(42);
__native_OptimizeFunctionOnNextCall(foo);
foo(42);
