function f() {
    let str = "aaaaaaaaaaaaaaaaaaaaaaaa";
    for (let i = 0; i < 32768; i++) {
        str += "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
    }
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f();
