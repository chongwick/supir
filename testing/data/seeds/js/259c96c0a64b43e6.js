function foo(x) {
  return Math.exp(x);
}

__native_PrepareFunctionForOptimization(foo);
foo(12.3);
var r1 = foo(12.3);
__native_OptimizeFunctionOnNextCall(foo);
var r2 = foo(12.3);

assertEquals(r1, r2);
