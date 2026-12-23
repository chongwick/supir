function f0() {
    return f0;
}
function main() {
    for (let v1 = 0; v1 < 5; v1++) {
        __native_OptimizeOsr();
        function f3() {
            let v4 = 2147483648;
            const v5 = v4--;
            v5 - v5;
            if (v1 === "boolean") {
                throw v4;
            }
            return v4;
        }
        const v10 = f3();
        function f11(a12, a13, a14, a15) {
            a13();
            a13();
            return a15;
        }
        f11(f0, f3);
        try { f11(f3, v10); } catch (e) {}
    }
}
__native_PrepareFunctionForOptimization(main);
main();
