function foo() {
    const buffer = new SharedArrayBuffer(1395, {
        "maxByteLength": 2110270,
    });
    const data = new DataView(buffer);
    data.setInt16();
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
