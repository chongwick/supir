function f0() {
    function f3(...a4) {
        function f5(a6) {
            const v8 = { params: a4, __proto__: null };
            var start = "";
            function f11() {
                start.__proto__ = "";
            }
            return v8;
        }
        f5.call(a4, f5);
        return f3;
    }
    const v13 = f3();
    f3(    v13());
}
const v16 = __native_PrepareFunctionForOptimization(f0);
f0();
const v18 = __native_OptimizeFunctionOnNextCall(f0);
f0();
