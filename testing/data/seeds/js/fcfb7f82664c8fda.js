const v3 = [0,,2.5];
function f4(a5) {
    const v6 = v3[1];
    for (let i8 = -0.0; i8 < a5;) {
        i8 += v6;
    }
    return v6;
}
__native_PrepareFunctionForOptimization(f4);
f4(5);
__native_OptimizeFunctionOnNextCall(f4);
f4();
