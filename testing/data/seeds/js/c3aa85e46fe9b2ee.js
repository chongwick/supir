function baz(deopt) {
  if (deopt) {
    bar.arguments[0].y.x = 17;
  }
}
__native_NeverOptimizeFunction(baz);

function bar(o, deopt) {
  o.y.x = 12;
  baz(deopt);
}

function foo(arg, deopt) {
  let o1 = { x : arg };
  let o2 = { y : o1 };
  bar(o2, deopt);
  __native_AssertEscapeAnalysisElided(o1);
  __native_AssertEscapeAnalysisElided(o2);
  return o2.y.x;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals(12, foo(42, false));
assertEquals(12, foo(42, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(12, foo(42, false));
assertOptimized(foo);

assertEquals(17, foo(42, true));
assertUnoptimized(foo);
