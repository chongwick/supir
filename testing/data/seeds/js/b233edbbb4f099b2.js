Array.prototype.__proto__ = {};

function foo() {
    const a = Array();
    a.entries().next();
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
