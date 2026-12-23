var g = function*() {};
;
__native_PrepareFunctionForOptimization(g);
var f = g();
__native_OptimizeFunctionOnNextCall(g);
f.next();
