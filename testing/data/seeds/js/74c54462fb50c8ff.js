function foo(x, deopt) {
  let o1 = { o : 25, x : x };
  let o2 = { o : o1 };
  __native_AssertEscapeAnalysisElided(o1);
  __native_AssertEscapeAnalysisElided(o2);
  o1.o = o2;

  if (deopt) {
    return o1.o.o;
  }

  return o1.o.o.x;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo(42, false));
assertEquals(42, foo(42, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo(42, false));
assertOptimized(foo);

// Triggering deopt.
let computed = foo(42, true);
// Not using assertEquals because it doesn't handle recursive objects.
assertSame(computed.o.o, computed);
assertEquals(42, computed.x);
assertUnoptimized(foo);
