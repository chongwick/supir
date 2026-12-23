function f1() {
    var DONT_DELETE = 4;
    function f5(a6, a7, a8, a9) {
        const v12 = (a9 & DONT_DELETE) === 0;
        const v13 = { configurable: v12 };
    }
    function f14() {
    }
    return f5({}, "foo", f14, -1);
}
__native_PrepareFunctionForOptimization(f1);
f1();
f1();
__native_OptimizeFunctionOnNextCall(f1);
f1();
