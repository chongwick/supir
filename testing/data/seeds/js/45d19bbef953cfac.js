function f(a0) {
    return "c".endsWith(a0);
}

function opt_me() {
    let i = 0xCCCC>>1;
    i++;
    let arr = [i];
    arr.some(f);
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(opt_me);
opt_me();
opt_me();
opt_me();
__native_OptimizeFunctionOnNextCall(opt_me);
opt_me();
