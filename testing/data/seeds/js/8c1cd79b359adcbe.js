var x = {};

function f(a) {
  a[200000000] = x;
};
__native_PrepareFunctionForOptimization(f);
f(new Array(100000));
f([]);
__native_OptimizeFunctionOnNextCall(f);
f([]);
