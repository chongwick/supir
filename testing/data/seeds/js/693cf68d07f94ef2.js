class C {
  constructor(x) { this.x = x; }
}

function foo(x) {
  let o = new C(x);
  if (x == 42) {
    o.y = 15;
  } else {
    o.y = 19;
  }
  __native_AssertEscapeAnalysisElided(o);
  return o.y;
}

__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(foo);
assertEquals(15, foo(42));
assertEquals(19, foo(41));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(15, foo(42));
assertEquals(19, foo(41));
