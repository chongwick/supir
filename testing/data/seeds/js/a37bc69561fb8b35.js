function f1(a2) {
    let v4 = -0;
    if (a2) {
        v4 = -3;
    }
    return (v4 ** 69) != -2147483648;
}
const v11 = __native_PrepareFunctionForOptimization(f1);
f1();
const v13 = __native_OptimizeFunctionOnNextCall(f1);
f1(f1);
