const a = 0;

function foo(b) {
  return !(a * b);
}

__native_PrepareFunctionForOptimization(foo);
foo(0);
foo(0);
__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(0));
