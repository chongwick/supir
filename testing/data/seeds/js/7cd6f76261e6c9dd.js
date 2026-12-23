function TestInlineCompare(o) {
  // Effect context.
  o.f();
  // Value context.
  var x = o.f();
  assertFalse(x);
  assertFalse(o.f());
  // Test context.
  if (o.f()) {
    assertTrue(false);  // Should not happen.
  }
}

__native_PrepareFunctionForOptimization(TestInlineCompare);
var o = {};
o.f = function() { return 0 === 1; };
for (var i = 0; i < 5; i++) TestInlineCompare(o);
__native_OptimizeFunctionOnNextCall(TestInlineCompare);
TestInlineCompare(o);
TestInlineCompare({f: o.f});
