function f(a, base) {
  a[base] = 1;
  a[base + 4] = 2;
  a[base] = 3;
};
__native_PrepareFunctionForOptimization(f);
var a1 = new Array(1024);
var a2 = new Array(128);
f(a1, 1);
f(a2, -2);
__native_OptimizeFunctionOnNextCall(f);
f(a1, -2);
