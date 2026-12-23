y = BigInt("0xffffffffffffffff");

function test() {
    let x = BigInt.asIntN(64, -1n);
    let result = x >> (y);
    return BigInt.asIntN(64, result);
}

__native_PrepareFunctionForOptimization(test);
assertEquals(-1n, test());
assertEquals(-1n, test());
__native_OptimizeFunctionOnNextCall(test)
assertEquals(-1n, test());
