"use strict";
eval();
var f = ({x}) => { };
__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(f);
