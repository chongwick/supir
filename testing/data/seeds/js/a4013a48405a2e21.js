function TestInlineConstant(o) {
  // Effect context.
  o.f();
  // Value context.
  var x = o.f();
  assertEquals(42, x);
  assertEquals(42, o.f());
  // Test context.
  if (!o.f()) {
    assertTrue(false);  // Should not happen.
  }
}

var o1 = {};
o1.f = function() { return 42; };
__native_PrepareFunctionForOptimization(TestInlineConstant);
for (var i = 0; i < 5; i++) TestInlineConstant(o1);
__native_OptimizeFunctionOnNextCall(TestInlineConstant);
TestInlineConstant(o1);
TestInlineConstant({f: o1.f});


// Test that we can inline a function that returns 'this'.
function TestInlineThis(o) {
  // Effect context.
  o.g();
  // Value context.
  var x = o.g();
  assertEquals(o, x);
  assertEquals(o, o.g());
  // Test context.
  if (!o.g()) {
    assertTrue(false);  // Should not happen.
  }
}

var o2 = {};
o2.g = function() { return this; };
__native_PrepareFunctionForOptimization(TestInlineThis);
for (var i = 0; i < 5; i++) TestInlineThis(o2);
__native_OptimizeFunctionOnNextCall(TestInlineThis);
TestInlineThis(o2);
TestInlineThis({g: o2.g});


// Test that we can inline a function that returns 'this.x'.
function TestInlineThisX(o) {
  // Effect context.
  o.h();
  // Value context.
  var x = o.h();
  assertEquals(42, x);
  assertEquals(42, o.h());
  // Test context.
  if (!o.h()) {
    assertTrue(false);  // Should not happen.
  }
}

var o3 = {y:0,x:42};
o3.h = function() { return this.x; };
__native_PrepareFunctionForOptimization(TestInlineThisX);
for (var i = 0; i < 5; i++) TestInlineThisX(o3);
__native_OptimizeFunctionOnNextCall(TestInlineThisX);
TestInlineThisX(o3);
TestInlineThisX({h: o3.h, x:42});


// Test that we can inline a function that returns 'this.x.length'.
function TestInlineThisXLength(o) {
  // Effect context.
  o.h();
  // Value context.
  var x = o.h();
  assertEquals(3, x);
  assertEquals(3, o.h());
  // Test context.
  if (!o.h()) {
    assertTrue(false);  // Should not happen.
  }
}

var o4 = {x:[1,2,3]};
o4.h = function() { return this.x.length; };
__native_PrepareFunctionForOptimization(TestInlineThisXLength);
for (var i = 0; i < 5; i++) TestInlineThisXLength(o4);
__native_OptimizeFunctionOnNextCall(TestInlineThisXLength);
TestInlineThisXLength(o4);
TestInlineThisXLength({h: o4.h, x:[1,2,3]});


// Test that we can inline a function that returns 'this.x.y'.
function TestInlineThisXY(o) {
  // Effect context.
  o.h();
  // Value context.
  var x = o.h();
  assertEquals(42, x);
  assertEquals(42, o.h());
  // Test context.
  if (!o.h()) {
    assertTrue(false);  // Should not happen.
  }
}

var o6 = {y:42}
var o5 = {e:o6};
o5.h = function() { return this.e.y; };
__native_PrepareFunctionForOptimization(TestInlineThisXY);
for (var i = 0; i < 5; i++) TestInlineThisXY(o5);
__native_OptimizeFunctionOnNextCall(TestInlineThisXY);
TestInlineThisXY(o5);
TestInlineThisXY({h: o5.h, e:o6});


// Test that we can inline a function that returns 'this.x.length'.
function TestInlineThisX0(o) {
  // Effect context.
  o.foo();
  // Value context.
  var x = o.foo();
  assertEquals(42, x);
  assertEquals(42, o.foo());
  // Test context.
  if (!o.foo()) {
    assertTrue(false);  // Should not happen.
  }
}

var o7 = {x:[42,43,44]};
o7.foo = function() { return this.x[0]; };
__native_PrepareFunctionForOptimization(TestInlineThisX0);
for (var i = 0; i < 5; i++) TestInlineThisX0(o7);
__native_OptimizeFunctionOnNextCall(TestInlineThisX0);
TestInlineThisX0(o7);
TestInlineThisX0({foo: o7.foo, x:[42,0,0]});
