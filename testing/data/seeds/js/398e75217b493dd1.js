class C {
  constructor(x) { this.x = x; }
}

// Keep the transition map alive to prevent GC from clearing feedback.
let gc_keep_alive = new C(1);
gc_keep_alive.y = 2;

function foo(x, b, deopt) {
  x = x + 2;
  let o = new C(x);
  __native_AssertEscapeAnalysisElided(o);

  let v = o.x;

  // Transitioning in a single branch.
  if (b) {
    o.y = 15;
  }

  if (deopt) {
    if (!o.z) { return o; }
  }

  return o.x;
}

__native_PrepareFunctionForOptimization(C);
__native_PrepareFunctionForOptimization(foo);
assertEquals(12, foo(10, true, false));
assertEquals(12, foo(10, false, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(12, foo(10, true, false));
assertEquals(12, foo(10, false, false));
assertOptimized(foo);

// Triggering deopt.
assertEquals({x : 12}, foo(10, false, true));
assertUnoptimized(foo);
