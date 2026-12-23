class C {
  constructor(x) { this.x = x; }
}

function foo(x) {
  let o = new C(x);
  o.y = 15;
  __native_AssertEscapeAnalysisElided(o);
  return o.y;
}

__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(foo);
assertEquals(15, foo(10));
assertEquals(15, foo(10));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(15, foo(10));
