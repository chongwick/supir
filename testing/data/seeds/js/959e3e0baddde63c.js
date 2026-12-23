function bar() {}
function foo() {
    var x = {};
    x.__defineSetter__('a', bar);
    x.a = 1;
}
__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();

__native_OptimizeFunctionOnNextCall(foo);
foo();
