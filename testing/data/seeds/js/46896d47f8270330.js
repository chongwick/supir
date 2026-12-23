var x = false;
function foo() {
    return x < x;
}
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeFunctionOnNextCall(foo);
assertFalse(foo());
