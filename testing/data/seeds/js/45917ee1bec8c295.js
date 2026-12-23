function f0() {
    for (let i2 = 0;
        (() => {
            return i2 < 10;
        })();
        i2++) {
        if (i2 <= NaN) {
            throw 0;
        }
    }
}
f0();
__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeMaglevOnNextCall(f0);
f0();
