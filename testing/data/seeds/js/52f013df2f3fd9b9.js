(function() {
function foo(x) {
  __native_TurbofanStaticAssert(1 * x == x + 0);
};
__native_PrepareFunctionForOptimization(foo);
foo(121);
foo(122);
__native_OptimizeFunctionOnNextCall(foo);
foo(123);
})();
