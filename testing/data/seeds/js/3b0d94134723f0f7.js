var setterCalled = false;
Object.prototype.__defineSetter__("x", function() { setterCalled = true; });

function runTest(test) {
  setterCalled = false;
  test();
}

function testProto() {
  try {
    throw 42;
  } catch(__proto__) {
    assertEquals(42, __proto__);
  }
}

function testAccessorSetter() {
  try {
    throw 42;
  } catch(x) {
    assertFalse(setterCalled);
    assertEquals(42, x);
  }
}

runTest(testProto);
runTest(testAccessorSetter);
