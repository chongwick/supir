function g() { if (false) throw 0; }
function f() { g(); }

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
f();
