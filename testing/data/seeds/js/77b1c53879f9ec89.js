var x = 0;
function foo(a) {
  return x in arguments;
}

__native_PrepareFunctionForOptimization(foo);
foo();
foo();

__native_OptimizeFunctionOnNextCall(foo);
assertTrue(foo(42));
assertFalse(foo());
