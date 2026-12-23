function f1() {
    v0 = Math.sqrt(0);
    f2(v0);
}

function f2() {}

function f5(v0) {
    __native_OptimizeMaglevOnNextCall(f1);
    f1();
    gc();
}

let v0 = 1;
__native_PrepareFunctionForOptimization(f1);
f5();
f5();
