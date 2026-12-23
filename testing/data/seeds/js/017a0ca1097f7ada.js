function foo() {
    const v11 = 8 * (8 >> undefined);
    const v12 = v11 + v11;
    return v12 + v12;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(256, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(256, foo());
