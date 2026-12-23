function f(a, v) {
  a[a.length] = v;
};
__native_PrepareFunctionForOptimization(f);
var a = [1.4];
f(a, 1);
f(a, 2);
__native_OptimizeFunctionOnNextCall(f);
f(a, {});
assertEquals(4, a.length);
