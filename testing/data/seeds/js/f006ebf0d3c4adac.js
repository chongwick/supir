function eq(a, b) {
  return a == b;
}

function eq_strict(a, b) {
  return a === b;
}

function le(a, b) {
  return a <= b;
}

function lt(a, b) {
  return a < b;
}

function ge(a, b) {
  return a >= b;
}

function gt(a, b) {
  return a > b;
}

function test(a, b) {
  // Check CompareIC for equality of known objects.
  assertTrue(eq(a, a));
  assertTrue(eq(b, b));
  assertFalse(eq(a, b));
  // Check CompareIC for strict equality of known objects.
  assertTrue(eq_strict(a, a));
  assertTrue(eq_strict(b, b));
  assertFalse(eq_strict(a, b));
  // Check CompareIC for less than or equal of known objects.
  assertTrue(le(a, a));
  assertTrue(le(a, b));
  assertTrue(le(b, a));
  // Check CompareIC for less than of known objects.
  assertFalse(lt(a, a));
  assertFalse(lt(a, b));
  assertFalse(lt(b, a));
  // Check CompareIC for greater than or equal of known objects.
  assertTrue(ge(a, a));
  assertTrue(ge(a, b));
  assertTrue(ge(b, a));
  // Check CompareIC for greater than of known objects.
  assertFalse(gt(a, a));
  assertFalse(gt(a, b));
  assertFalse(gt(b, a));
}

// Prepare two objects in slow mode that have the same map.
var obj1 = __native_OptimizeObjectForAddingMultipleProperties({}, 1);
var obj2 = __native_OptimizeObjectForAddingMultipleProperties({}, 1);

// Test original objects.
assertTrue(__native_HaveSameMap(obj1, obj2));
test(obj1, obj2);

// Test after adding property to first object.
obj1.x = 1;
assertTrue(__native_HaveSameMap(obj1, obj2));
test(obj1, obj2);

// Test after adding property to second object.
obj2.y = 2;
assertTrue(__native_HaveSameMap(obj1, obj2));
test(obj1, obj2);
