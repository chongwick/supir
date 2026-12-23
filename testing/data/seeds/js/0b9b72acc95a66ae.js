var A = {};

A[Symbol.hasInstance] = function(x) {
  __native_DeoptimizeFunction(foo);
  return 1;
};

var a = {};

function foo(o) {
  return o instanceof A;
};
__native_PrepareFunctionForOptimization(foo);
foo(a);
foo(a);
assertTrue(foo(a) !== 1);
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(a) !== 1);
