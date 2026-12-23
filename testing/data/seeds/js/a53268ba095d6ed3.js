function TestInlineOneParam(o, p) {
  // Effect context.
  o.f(p);
  // Value context.
  var x = o.f(p);
  assertEquals(42, x);
  assertEquals(42, o.f(p));
  // Test context.
  if (!o.f(p)) {
    assertTrue(false);  // Should not happen.
  }
}

__native_PrepareFunctionForOptimization(TestInlineOneParam);
var obj = {x:42};
var o1 = {};
o1.f = function(o) { return o.x; };
for (var i = 0; i < 5; i++) TestInlineOneParam(o1, obj);
__native_OptimizeFunctionOnNextCall(TestInlineOneParam);
TestInlineOneParam(o1, obj);
TestInlineOneParam({f: o1.f}, {x:42});


function TestInlineTwoParams(o, p) {
  var y = 43;
  // Effect context.
  o.h(y, y);
  // Value context.
  var x = o.h(p, y);
  assertEquals(true, x);
  assertEquals(false, o.h(y, p));
  // Test context.
  if (!o.h(p, y)) {
    assertTrue(false);  // Should not happen.
  }

  // Perform the same tests again, but this time with non-trivial
  // expressions as the parameters.

  // Effect context.
  o.h(y + 1, y + 1);
  // Value context.
  var x = o.h(p + 1, y + 1);
  assertEquals(true, x);
  assertEquals(false, o.h(y + 1, p + 1));
  // Test context.
  if (!o.h(p + 1, y + 1)) {
    assertTrue(false);  // Should not happen.
  }
}

__native_PrepareFunctionForOptimization(TestInlineTwoParams);
var o2 = {};
o2.h = function(i, j) { return i < j; };
for (var i = 0; i < 5; i++) TestInlineTwoParams(o2, 42);
__native_OptimizeFunctionOnNextCall(TestInlineTwoParams);
TestInlineTwoParams(o2, 42);
TestInlineTwoParams({h: o2.h}, 42);
