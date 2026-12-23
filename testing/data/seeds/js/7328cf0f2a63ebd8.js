function foo(x) {
  let o = { x : x };
  if (x == 42) {
    o.x = 17;
  } else {
    o.x = 17;
  }
  // When merging here, there is no need to insert a Phi, since both
  // predecessors have the same value.
  __native_AssertEscapeAnalysisElided(o);
  return o.x;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(17, foo(42));
assertEquals(17, foo(41));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(17, foo(42));
assertEquals(17, foo(41));
