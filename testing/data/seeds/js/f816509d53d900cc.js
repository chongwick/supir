function bar() {
  return {__proto__: this};
}
function foo(a) {
  a[0] = 0.3;
};
__native_PrepareFunctionForOptimization(foo);
foo(bar());
__native_OptimizeFunctionOnNextCall(foo);
foo(bar());
