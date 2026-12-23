function foo() {
    const v0 = [];
    v0[8] = 4.2;
    for (let v2 = 0; v2 < 5; v2++) {
        v2++;
        const v5 = v0[4] ?? v2;
        v5 ^ v5;
        const v7 = __native_OptimizeOsr();
    }
}

__native_PrepareFunctionForOptimization(foo);
foo();
