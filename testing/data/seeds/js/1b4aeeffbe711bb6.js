function baz(deopt) {
  if (deopt) {
    bar.arguments[0].x += 17;
  }
}
__native_NeverOptimizeFunction(baz);

function bar(o, deopt) {
  o.x += 2;
  baz(deopt);
}

function foo(arg, n, deopt) {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    let o = { x : arg };
    bar(o, i == 3 && deopt);
    __native_AssertEscapeAnalysisElided(o);
    sum += o.x;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
assertEquals(176, foo(42, 4, false));
assertEquals(440, foo(42, 10, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(176, foo(42, 4, false));
assertEquals(440, foo(42, 10, false));
assertOptimized(foo);

assertEquals(440+17, foo(42, 10, true));
assertUnoptimized(foo);
