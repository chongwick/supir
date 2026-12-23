function f(arr) {
    let phi = arr ? 1 : 42.5;
    phi |= 0;
    arr[5] = phi;
}

let arr = Array(10);
gc();
gc();

__native_PrepareFunctionForOptimization(f);
f(arr);
__native_OptimizeMaglevOnNextCall(f);
f(arr);
gc();
