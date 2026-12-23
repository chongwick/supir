function foo(b) {
  let p1 = b ? 1 : 12;
  let p2 = b ? p1 : 15;
  return b + 2;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(44, foo(42));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(44, foo(42));
