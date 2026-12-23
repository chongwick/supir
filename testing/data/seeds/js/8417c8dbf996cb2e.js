function f() {}
f.prototype = 42;

function g(a) {
  a.stack;
}

__native_PrepareFunctionForOptimization(g);
Error.captureStackTrace(f);
g(f);
g(f);
g(f);
__native_OptimizeFunctionOnNextCall(g);
g(f);
