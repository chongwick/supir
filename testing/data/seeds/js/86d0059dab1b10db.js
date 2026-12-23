function MaxLT(x, y) {
  if (x < y) return y;
  return x;
}

function MaxLE(x, y) {
  if (x <= y) return y;
  return x;
}

function MaxGE(x, y) {
  if (x >= y) return x;
  return y;
}

function MaxGT(x, y) {
  if (x > y) return x;
  return y;
}


// First test primitive values.
function TestPrimitive(max, x, y) {
  assertEquals(max, MaxLT(x, y), "MaxLT - primitive");
  assertEquals(max, MaxLE(x, y), "MaxLE - primitive");
  assertEquals(max, MaxGE(x, y), "MaxGE - primitive");
  assertEquals(max, MaxGT(x, y), "MaxGT - primitive");
}

TestPrimitive(1, 0, 1);
TestPrimitive(1, 1, 0);
TestPrimitive(4, 3, 4);
TestPrimitive(4, 4, 3);
TestPrimitive(0, -1, 0);
TestPrimitive(0, 0, -1)
TestPrimitive(-2, -2, -3);
TestPrimitive(-2, -3, -2);

TestPrimitive(1, 0.1, 1);
TestPrimitive(1, 1, 0.1);
TestPrimitive(4, 3.1, 4);
TestPrimitive(4, 4, 3.1);
TestPrimitive(0, -1.1, 0);
TestPrimitive(0, 0, -1.1)
TestPrimitive(-2, -2, -3.1);
TestPrimitive(-2, -3.1, -2);


// Test non-primitive values and watch for valueOf call order.
function TestNonPrimitive(order, f) {
  var result = "";
  var x = { valueOf: function() { result += "x"; } };
  var y = { valueOf: function() { result += "y"; } };
  f(x, y);
  assertEquals(order, result);
}

TestNonPrimitive("xy", MaxLT);
TestNonPrimitive("xy", MaxLE);
TestNonPrimitive("xy", MaxGE);
TestNonPrimitive("xy", MaxGT);

// Test compare in case of aliased registers.
function CmpX(x) { if (x == x) return 42; }
assertEquals(42, CmpX(0));

function CmpXY(x) { var y = x; if (x == y) return 42; }
assertEquals(42, CmpXY(0));


// Test compare against null.
function CmpNullValue(x) { return x == null; }
assertEquals(false, CmpNullValue(42));

function CmpNullTest(x) { if (x == null) return 42; return 0; }
assertEquals(42, CmpNullTest(null));

var g1 = 0;
function CmpNullEffect() { (g1 = 42) == null; }
CmpNullEffect();
assertEquals(42, g1);
