function opt() {
    "abcdefgh".startsWith("abcdefgh");
}
__native_PrepareFunctionForOptimization(opt);
opt();
__native_OptimizeFunctionOnNextCall(opt);
opt();
