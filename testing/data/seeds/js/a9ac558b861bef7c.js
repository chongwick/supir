var v = {0: 0, 1: 1, '01': 7};
function foo(index) {
    return [v[index], v[index + 1], index + 1];
};

__native_PrepareFunctionForOptimization(foo);
assertEquals(foo(0), [0, 1, 1]);
assertEquals(foo(0), [0, 1, 1]);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(foo(0), [0, 1, 1]);
assertEquals(foo('0'), [0, 7, '01']);
