function f1() {
    (true ? typeof~0 === "bigint" : 0) && 0;
}
__native_PrepareFunctionForOptimization(f1);
__native_OptimizeMaglevOnNextCall(f1);
f1();
