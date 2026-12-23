function baz(deopt) {
  if (deopt) {
    bar.arguments[0].x = 17.29;
  }
}
__native_NeverOptimizeFunction(baz);

function bar(o, deopt) {
  o.x = 12.37;
  baz(deopt);
}

function foo(arg, deopt) {
  let o = { x : arg };
  bar(o, deopt);
  __native_AssertEscapeAnalysisElided(o);
  return o.x + 3;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals(15.37, foo(42.5, false));
assertEquals(15.37, foo(42.5, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(15.37, foo(42, false));
assertOptimized(foo);

assertEquals(20.29, foo(42, true));
assertUnoptimized(foo);
