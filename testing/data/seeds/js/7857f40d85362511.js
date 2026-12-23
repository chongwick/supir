function foo(o) {
    return o.length;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(6, foo("string"));
assertEquals(undefined, foo(4.2));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(6, foo("string"));
assertEquals(undefined, foo(4.2));
