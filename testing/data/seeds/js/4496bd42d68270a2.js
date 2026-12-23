function use(x) {}

function test(a1, a2) {
   use(++a2 ** -2147483647);
}

__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test(2147483649, -936768208);
