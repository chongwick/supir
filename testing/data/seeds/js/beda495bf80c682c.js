function bar(a, b) {
  return arguments;
}

function foo(x) {
  return bar(x)[0] == 42;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
foo();
__native_OptimizeMaglevOnNextCall(foo);
assertFalse(foo(24));
assertTrue(foo(42));
