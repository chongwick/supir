function f0() {
    const v1 = [];
    v1[8] = 4.2;
    for (let v3 = 0; v3 < 5; v3++) {
        let v4 = v1[4];
        for (let v5 = 0; v5 < 5; v5++) {
            v3 = v4;
            try { v4.n(); } catch (e) {}
            ++v4;
        }
    }
}

__native_PrepareFunctionForOptimization(f0);
f0();
f0();
__native_OptimizeFunctionOnNextCall(f0);
f0();
