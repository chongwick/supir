function f() {
    const v9 = -Infinity && -27872;
    +v9;
    v9 % v9;
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeMaglevOnNextCall(f);
f();
