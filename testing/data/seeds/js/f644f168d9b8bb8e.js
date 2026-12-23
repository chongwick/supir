'use strict'

function f() {
    return arguments;
}

var arr = [];
arr.length=0x8000;
var g = f.bind(null,...arr);

function test() {
    return g();
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(test);
test();
__native_OptimizeFunctionOnNextCall(test);
assertEquals(test().length, arr.length);
