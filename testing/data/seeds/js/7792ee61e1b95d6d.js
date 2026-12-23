function bar(x) {
  // ~ 43 bytecodes
  return [1, 2, x, x, x, x, 7, 8, 9, 10];
}

function transition(o) {
  o.x = 1.11;
}
__native_NeverOptimizeFunction(transition)

function baz(o) {
  // ~ 67 bytecodes
  if (o.x == 553) {
    o.x + o.X + o.y + o.Y + o.z + o.Z;
  }
  return o.x == 1.11;
}

function foo() {
  let o = bar(); // Will be inlined first
  transition(o); // Will never be inlined
  return baz(o); // Will be inlined second and will thus see the
                 // InilinedAllocation for {o}, but won't see the transitions.
}

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(baz);
__native_PrepareFunctionForOptimization(foo);
assertEquals(true, foo());
assertEquals(true, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(true, foo());
assertOptimized(foo);
