y = -BigInt("9223372036854775808")
function b() {
    let x = BigInt.asUintN(64, -1n);
    return BigInt.asIntN(64, x << y);
}

__native_PrepareFunctionForOptimization(b);
assertEquals(0n, b());
__native_OptimizeFunctionOnNextCall(b);
assertEquals(0n, b());
