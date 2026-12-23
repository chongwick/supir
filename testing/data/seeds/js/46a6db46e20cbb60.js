function testLiteral(size) {

  // Build object-literal string.
  var literal = "var o = { ";

  for (var i = 0; i < size; i++) {
    if (i > 0) literal += ",";
    literal += 'a' + i + ':' + i;
  }
  literal += "}";

  // Create the object literal.
  eval(literal);

  // Check that the properties have the expected values.
  for (var i = 0; i < size; i++) {
    assertEquals(i, o['a' + i]);
  }
}
function testElementLiteral(size) {

  // Build object-literal string.
  var literal = "var o = { ";

  for (var i = 0; i < size; i++) {
    if (i > 0) literal += ",";
    literal += i + ':\'' + i + '\'';
  }
  literal += "}";

  // Create the object literal.
  eval(literal);

  // Check that the properties have the expected values.
  for (var i = 0; i < size; i++) {
    assertEquals(i + '', o[i]);
  }
}

// The sizes to test.
var sizes = [0, 1, 2, 100, 200, 400, 1000];

// Run the test.
for (var i = 0; i < sizes.length; i++) {
  testLiteral(sizes[i]);
  testElementLiteral(sizes[i]);
}


// Null prototype literal with properties stays in fast mode.


function TestNullProtoLiteralOptimized() {
  function f() {
    return {__proto__: null, bar: 'barValue'};
  };
  __native_PrepareFunctionForOptimization(f);
  let obj = f();
  assertTrue(__native_HasFastProperties(obj));
  assertEquals(Object.getPrototypeOf(obj), null);
  assertEquals(["bar"], Object.keys(obj));
  assertEquals("barValue", obj.bar);
  obj.bar = "barValue2";
  assertEquals("barValue2", obj.bar);

  __native_OptimizeFunctionOnNextCall(f);
  obj = f();
  assertTrue(__native_HasFastProperties(obj));
  assertEquals(Object.getPrototypeOf(obj), null);
  assertEquals(["bar"], Object.keys(obj));
  assertEquals("barValue", obj.bar);
  obj.bar = "barValue2";
  assertEquals("barValue2", obj.bar);
};
TestNullProtoLiteralOptimized();
TestNullProtoLiteralOptimized();
