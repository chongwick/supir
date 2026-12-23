function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}

let int64Max = 9223372036854775807n;

__native_PrepareFunctionForOptimization(add);
assertEquals(3n, add(1n, 2n));
__native_OptimizeFunctionOnNextCall(add);
assertEquals(3n, add(1n, 2n));
// This will cause an overflow on the int64.
assertEquals(int64Max + int64Max, add(int64Max, int64Max));

__native_PrepareFunctionForOptimization(sub);
assertEquals(-1n, sub(1n, 2n));
__native_OptimizeFunctionOnNextCall(sub);
assertEquals(-1n, sub(1n, 2n));
// This will cause an overflow on the int64.
assertEquals(int64Max + int64Max, sub(int64Max, -int64Max));

__native_PrepareFunctionForOptimization(mul);
assertEquals(6n, mul(2n, 3n));
__native_OptimizeFunctionOnNextCall(mul);
assertEquals(6n, mul(2n, 3n));
// This will cause an overflow on the int64.
assertEquals(int64Max * int64Max, mul(int64Max, int64Max));
