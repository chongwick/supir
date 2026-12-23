function foo() {
    for (let v0 = 0; v0 < 5; v0++) {
        const v1 = __native_OptimizeOsr();
        function f2() {
            let v3 = 0;
            const v5 = Math.expm1(v3);
            v5 * v5;
            v3 ^= v5;
            return Math;
        }
        f2();
    }
}

__native_PrepareFunctionForOptimization(foo);
foo();
