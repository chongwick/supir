function __f_41() {
    return "abc".charCodeAt(undefined/2);
}

__native_PrepareFunctionForOptimization(__f_41);
assertEquals(97, __f_41());
__native_OptimizeMaglevOnNextCall(__f_41);
assertEquals(97, __f_41());
