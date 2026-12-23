function f0() {
    return f0;
}
function f1() {
    return f1;
}
function get_f1(a0, a1) {
    Math.floor(-a1);
    Function();
    return f1;
}
function opt_me() {
    for (let i = 0; i < 50; i++) {
        get_f1();
    }
    const f1 = get_f1();
    f1.call("AAA", f0);
}

__native_PrepareFunctionForOptimization(opt_me);
opt_me();
opt_me();
opt_me();
__native_OptimizeFunctionOnNextCall(opt_me);
opt_me();
