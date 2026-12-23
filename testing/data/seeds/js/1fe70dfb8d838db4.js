function foo() {
    let [val] = [undefined];
    return val;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(undefined, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(undefined, foo());
