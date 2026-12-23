function foo(x) {
  return Math.imul(x | 0, 2);
};
__native_PrepareFunctionForOptimization(foo);
print(foo(1));
print(foo(1));
__native_OptimizeFunctionOnNextCall(foo);
print(foo(1));
