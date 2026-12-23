function foo(b) {
    let x = 3.1;
    if(b) x = 1;
    return x ** Infinity;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(NaN, foo(true));
assertEquals(Infinity, foo(false));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(NaN, foo(true));
assertEquals(Infinity, foo(false));
