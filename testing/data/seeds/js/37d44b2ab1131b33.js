function foo(x) {
  x = Math.clz32(x);
  return "a".indexOf("a", x);
};
__native_PrepareFunctionForOptimization(foo);
foo(1);
foo(1);
__native_OptimizeFunctionOnNextCall(foo);
foo();
