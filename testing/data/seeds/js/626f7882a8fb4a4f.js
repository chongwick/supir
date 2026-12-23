function C() {}
C.__proto__ = null;

function f(c) { return 0 instanceof c; }

__native_PrepareFunctionForOptimization(f);
f(C);
__native_OptimizeFunctionOnNextCall(f);
assertThrows(() => f(0));
