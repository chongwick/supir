function f() {}
let array = [];
array.length = 65525;
let bound = f.bind(null, ...array);
function g() { bound(1); }
__native_PrepareFunctionForOptimization(g);
g();
__native_OptimizeFunctionOnNextCall(g);
g()
