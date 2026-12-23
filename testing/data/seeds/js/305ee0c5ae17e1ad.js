let x = 0;

function foo(y) {
  x = y;
  x = y;
}

__native_PrepareFunctionForOptimization(foo);
foo(0);

__native_OptimizeMaglevOnNextCall(foo);
foo(0);
assertMaglevved(foo);
assertEquals(0, x);
