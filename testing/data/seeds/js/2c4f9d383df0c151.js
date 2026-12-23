let v0 = 405;
function foo() {
    v0 <<= 1000;
}
__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeMaglevOnNextCall(foo);
foo();
