var GLOBAL;
function TestInlineGlobalLoad(o) {
  // Effect context.
  GLOBAL = 42;
  o.f();
  // Value context.
  var x = o.f();
  assertEquals(42, x);
  GLOBAL = 87;
  assertEquals(87, o.f());
  // Test context.
  if (!o.f()) {
    assertTrue(false);  // Should not happen.
  }
}

__native_PrepareFunctionForOptimization(TestInlineGlobalLoad);
var o = {};
o.f = function() { return GLOBAL; };
for (var i = 0; i < 5; i++) TestInlineGlobalLoad(o);
__native_OptimizeFunctionOnNextCall(TestInlineGlobalLoad);
TestInlineGlobalLoad(o);
TestInlineGlobalLoad({f: o.f});
