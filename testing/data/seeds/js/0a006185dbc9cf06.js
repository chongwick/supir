function foo(a, b) {
    return a - b;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(-1n, foo(1n, 2n));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1n, foo(2n, 1n));
assertOptimized(foo);
assertThrows(() => foo(2n, undefined));
if (__native_Is64Bit()) {
    assertUnoptimized(foo);
}
__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(-1n, foo(1n, 2n));
assertOptimized(foo);
assertThrows(() => foo(undefined, 2n));
assertOptimized(foo);
