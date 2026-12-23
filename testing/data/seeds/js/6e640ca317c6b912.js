function f(a) {
  a.x = 0;
  a[0] = 0.1;
  a.x = {};
};
__native_PrepareFunctionForOptimization(f);
f(new Array(1));
f(new Array(1));
f(new Array());

__native_OptimizeFunctionOnNextCall(f);
f(new Array(1));
