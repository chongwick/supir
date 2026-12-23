"use strict";

class C {}

function foo(x, f) {
    x + x;
    try { f.apply(foo, arguments); } catch (e) {}
}

__native_PrepareFunctionForOptimization(foo);
foo(0, C);
foo(0, C);
__native_OptimizeFunctionOnNextCall(foo);
foo(0, C);
