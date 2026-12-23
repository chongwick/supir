function baz(deopt) {
  if (deopt) {
    assertEquals(bar.arguments[0].x, 6.05);
  }
}
__native_NeverOptimizeFunction(baz);

function bar(o, deopt) {
  baz(deopt);
  o.x = "abc";
}

function foo(a, deopt) {
  let v = a + 4.5;
  let o = { x : v };
  bar(o, deopt);
  __native_AssertEscapeAnalysisElided(o);
  return o.x;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals("abc", foo(1.55, false));
assertEquals("abc", foo(1.55, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals("abc", foo(1.55, false));
assertOptimized(foo);

assertEquals("abc", foo(1.55, true));
assertUnoptimized(foo);
