function f0() {
    for (let i3 = 0; i3 < 1; i3++) {
        function f9() {
        }
    }
}
const v16 = __native_PrepareFunctionForOptimization(f0);
const v18 = f0();
const v19 = __native_OptimizeFunctionOnNextCall(f0);
f0();
