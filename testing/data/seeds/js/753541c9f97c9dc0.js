function baz(deopt) {
  if (deopt) {
    bar.arguments[0][2] = 17;
  }
}
__native_NeverOptimizeFunction(baz);

function bar(o, deopt) {
  o[2] = 12;
  baz(deopt);
}

function foo(arg, deopt) {
  let x = [ 0, 1, arg ];
  bar(x, deopt);
  __native_AssertEscapeAnalysisElided(x);
  return x[2];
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
