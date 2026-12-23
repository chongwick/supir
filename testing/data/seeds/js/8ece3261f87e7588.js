function baz(deopt) {
  if (deopt) {
    bar.arguments[0].y.x += 17;
  }
}
__native_NeverOptimizeFunction(baz);

function bar(o, deopt) {
  o.y.x += 12;
  baz(deopt);
}

function foo(arg, deopt) {
  let o1 = { x : arg };
  let o2 = { y : undefined };
  for (let i = 0; i < 5; i++) {
    o2.y = o1;
  }
  // Accessing {o1} through a load from {o2}.
  let o3 = { y : o2.y };
  bar(o3, deopt);
  __native_AssertEscapeAnalysisElided(o1);
  __native_AssertEscapeAnalysisElided(o2);
  __native_AssertEscapeAnalysisElided(o3);
  return o3.y.x + o2.y.x;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals(108, foo(42, false));
assertEquals(108, foo(42, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(108, foo(42, false));
assertOptimized(foo);

assertEquals(142, foo(42, true));
assertUnoptimized(foo);
