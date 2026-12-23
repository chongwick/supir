let a = new Float32Array(1000);
function foo(i) {
    return a[i];
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(0, foo(0));
assertEquals(0, foo(0));

__native_OptimizeMaglevOnNextCall(foo);
assertEquals(undefined, foo(0x40000000)); // On 32 bits, this will overflow the array index.
