function f6(a7) {
    a7 >>> a7;
    const v12 = a7 == a7; // NumberOrBoolean
    v12 || v12;
}
__native_PrepareFunctionForOptimization(f6);

f6(false);
f6(-8.45);
__native_OptimizeMaglevOnNextCall(f6);
f6();
