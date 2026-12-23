function C() {}
__native_CompleteInobjectSlackTracking(new C());

function f() {
  // Create a non-escaping object.
  var o = new C();
  // Add an out-of-object double property.
  o.x = 0.5;
  __native_DeoptimizeNow();
  return o.x + 0.25;
}

__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
assertEquals(0.75, f());
