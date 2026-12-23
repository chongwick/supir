function inlined(x) {
  return x + x;
}

function foo(y) {
  let a = inlined(1);
  let b = inlined(y);
  return a + b;
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(inlined);
assertEquals(6, foo(2));
__native_OptimizeMaglevOnNextCall(foo);
assertEquals(6, foo(2));
assertEquals(6.2, foo(2.1));
