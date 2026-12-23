function f0() {
    try {
        undefined.x;
    } catch(e4) {
        gc();
        const o7 = {
            "preventExtensions": e4,
        };
    }
}

__native_PrepareFunctionForOptimization(f0);
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
