function foo() {
    for (var x in this) {};
    if (true) x++;
    return x++;
};

__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo());
