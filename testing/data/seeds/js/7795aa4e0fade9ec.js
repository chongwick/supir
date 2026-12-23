"use strict";

var global;

function g() { global = this; }
Object.defineProperty(Number.prototype, "prop", { get: g });
function f(s) { s.prop; }

__native_PrepareFunctionForOptimization(f);
f(1);
f(1);
__native_OptimizeFunctionOnNextCall(f);
f(1);
