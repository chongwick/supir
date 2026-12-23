function foo(unused1, unused2, bigint) {
    const temp = -bigint;
}

function bar() {
    const arr = Array();
    const obj = Object();
    arr.reduce(foo, 0)
}

__native_PrepareFunctionForOptimization(foo);
foo(0, 0, 2316465375n);
__native_OptimizeFunctionOnNextCall(foo);
foo(0, 0, 2316465375n);

__native_PrepareFunctionForOptimization(bar);
bar();
__native_OptimizeFunctionOnNextCall(bar);
bar();
