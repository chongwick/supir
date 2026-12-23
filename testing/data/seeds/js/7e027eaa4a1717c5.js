function foo(a, i) {
  a[i].x;
};
__native_PrepareFunctionForOptimization(foo);
var a = [, 0.1];
foo(a, 1);
foo(a, 1);
__native_OptimizeFunctionOnNextCall(foo);
assertThrows(() => foo(a, 0), TypeError);
