function foo(x, b, deopt) {
  let outer_obj = { x : x, y : x };
  __native_AssertEscapeAnalysisElided(outer_obj);

  if (b) {
    // {inner_obj} is stored in `outer_obj.x`, and given that {outer_obj}
    // doesn't escape, we'll create a phi for its `x` field after this if (since
    // when the if isn't taken it will keep its initial value), which means that
    // {inner_obj} will flow into a phi, which is currently considered an
    // escaping use.
    let inner_obj = { i : x };
    outer_obj.x = inner_obj;
  }

  if (deopt) { return outer_obj.x; }

  return outer_obj.y;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(42, foo(42, true, false));
assertEquals(42, foo(42, true, false));
assertEquals(42, foo(42, false, false));

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(42, foo(42, true, false));
assertEquals(42, foo(42, false, false));
assertOptimized(foo);

// Triggering deopt.
assertEquals({ i : 42 }, foo(42, true, true));
assertUnoptimized(foo);
