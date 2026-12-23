const o1 = {
    "type": "function",
};
function f2() {
    for (let v5 = 0; v5 < 5; v5++) {
        v5 **= 256;
        const o6 = {
            "type": v5,
        };
        const o8 = {
            get b() {
            },
        };
    }
}
__native_PrepareFunctionForOptimization(f2);
f2(f2());
__native_OptimizeFunctionOnNextCall(f2);
f2();
