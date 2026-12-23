function baz(deopt) {
  if (deopt) {
    bar.arguments[0].x += 17;
  }
}
__native_NeverOptimizeFunction(baz);

function bar(o, deopt) {
  o.x += 5;
  baz(deopt);
}

function foo(arg, c, deopt) {
  let r = arg;
  if (c) {
    let o = { x : arg };
    bar(o, deopt);
    __native_AssertEscapeAnalysisElided(o);
    r += o.x;
  }
  return r * 2;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals(84, foo(42, false, false));
assertEquals(178, foo(42, true, false));
assertEquals(178, foo(42, true, false));


__native_OptimizeFunctionOnNextCall(foo);
assertEquals(84, foo(42, false, false));
assertEquals(178, foo(42, true, false));
assertOptimized(foo);

assertEquals(212, foo(42, true, true));
assertUnoptimized(foo);
