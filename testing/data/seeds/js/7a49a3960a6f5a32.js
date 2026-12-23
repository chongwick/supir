function foo(x, deopt) {
  let o = { x : x };
  __native_AssertEscapeAnalysisElided(o);

  // Creating a loop with no loop phis and with multiple predecessors,
  // and escape analysis will insert an EscapeAnalysisPhi inside.
  if (x == 2) {
    o.x = 3;
  } else {
    o.x = 4;
  }
  while (true) {
    if (o.x == 10) {
      break;
    }
    o.x = o.x + 1;
  }

  if (deopt) {
    x+3; // no feedback ==> unconditional deopt.
    return o;
  }

  return o.x;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(10, foo(2, false));
assertEquals(10, foo(2, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(10, foo(2, false));
assertOptimized(foo);

// Triggering deopt.
assertEquals({ x : 10 }, foo(2, true));
assertUnoptimized(foo);
