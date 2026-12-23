function f0(a1, a2) {
    for (let i = 0; i < 5; i++) {
        const v3 = a1 | a2;
        for (let v4 = 0; v4 < 5; v4++) {
        }
        a1 = v3;
    }
    return a1;
}
function f5() {
    let v7 = f0(Infinity);
    return v7--;
}

__native_PrepareFunctionForOptimization(f0);
__native_PrepareFunctionForOptimization(f5);
f5();
__native_OptimizeFunctionOnNextCall(f5);
f5();
