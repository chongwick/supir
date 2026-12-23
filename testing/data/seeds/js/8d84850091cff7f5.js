const m = Math.cbrt();
function f() {
    const arr = [];
    arr[1] = 4.2;
    const k = arr[0] ?? m;
    k ^ k;
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeMaglevOnNextCall(f);
f();
