function f(x, b) {
    if (b) return Math.trunc(+(x))
    else return Math.trunc(Number(x))
}

__native_PrepareFunctionForOptimization(f);
f("1", true);
f("2", true);
f("2", false);
__native_OptimizeFunctionOnNextCall(f);
f(3n);
