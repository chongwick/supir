function dead1(x, y) {
    var a = x | 0, b = y | 0;
    a * b;
    a << b;
    a >> b;
    a >>> b;
    a | b;
    a & b;
    a ^ b;
    return x;
}

function dead2(x, y) {
    var a = x | 0, b = y | 0;
    (a | 0) * b;
    (a | 0) << b;
    (a | 0) >> b;
    (a | 0) >>> b;
    (a | 0) | b;
    (a | 0) & b;
    (a | 0) ^ b;
    return x;
}

function dead3(a, b) {
    a == 2 ? (a * b) : (b * a); // dead
    return a;
}

__native_PrepareFunctionForOptimization(dead1);
assertTrue(dead1(33, 32) == 33);
assertTrue(dead1(33, 32) == 33);
__native_OptimizeFunctionOnNextCall(dead1);
assertTrue(dead1(33, 32) == 33);

__native_PrepareFunctionForOptimization(dead2);
assertTrue(dead2(34, 11) == 34);
assertTrue(dead2(34, 11) == 34);
__native_OptimizeFunctionOnNextCall(dead2);
assertTrue(dead2(34, 11) == 34);

__native_PrepareFunctionForOptimization(dead3);
assertTrue(dead3(35, 12) == 35);
assertTrue(dead3(35, 12) == 35);
__native_OptimizeFunctionOnNextCall(dead3);
assertTrue(dead3(35, 12) == 35);
