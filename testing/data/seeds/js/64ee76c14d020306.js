"use strict";

var a = [];
Object.defineProperty(a, "0", {configurable: false, value: 10});
assertEquals(1, a.length);
var setter = ()=>{ a.length = 0; };
__native_PrepareFunctionForOptimization(setter);
assertThrows(setter);
assertThrows(setter);
__native_OptimizeFunctionOnNextCall(setter);
assertThrows(setter);
