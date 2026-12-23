var test_id = 0;

function testTrunc(expected, input) {
  var test = new Function('n',
                          '"' + (test_id++) + '";return Math.trunc(n)');
  __native_PrepareFunctionForOptimization(test);
  assertEquals(expected, test(input));
  assertEquals(expected, test(input));
  assertEquals(expected, test(input));
  __native_OptimizeFunctionOnNextCall(test);
  assertEquals(expected, test(input));

  var test_double_input = new Function(
      'n',
      '"' + (test_id++) + '";return Math.trunc(+n)');
  __native_PrepareFunctionForOptimization(test_double_input);
  assertEquals(expected, test_double_input(input));
  assertEquals(expected, test_double_input(input));
  assertEquals(expected, test_double_input(input));
  __native_OptimizeFunctionOnNextCall(test_double_input);
  assertEquals(expected, test_double_input(input));

  var test_double_output = new Function(
      'n',
      '"' + (test_id++) + '";return Math.trunc(n) + -0.0');
  __native_PrepareFunctionForOptimization(test_double_output);
  assertEquals(expected, test_double_output(input));
  assertEquals(expected, test_double_output(input));
  assertEquals(expected, test_double_output(input));
  __native_OptimizeFunctionOnNextCall(test_double_output);
  assertEquals(expected, test_double_output(input));
}

function test() {
  // Ensure that a negative zero coming from Math.trunc is properly handled
  // by other operations.
  function itrunc(x) {
    return 1 / Math.trunc(x);
  }
  __native_PrepareFunctionForOptimization(itrunc);
  assertEquals(Infinity, itrunc(0));
  assertEquals(-Infinity, itrunc(-0));
  assertEquals(Infinity, itrunc(Math.PI / 4));
  assertEquals(-Infinity, itrunc(-Math.sqrt(2) / 2));
  assertEquals(-Infinity, itrunc({valueOf: function() { return "-0.1"; }}));
  __native_OptimizeFunctionOnNextCall(itrunc);

  testTrunc(100, 100);
  testTrunc(-199, -199);
  testTrunc(100, 100.1);
  testTrunc(4503599627370495.0, 4503599627370495.0);
  testTrunc(4503599627370496.0, 4503599627370496.0);
  testTrunc(-4503599627370495.0, -4503599627370495.0);
  testTrunc(-4503599627370496.0, -4503599627370496.0);
  testTrunc(9007199254740991.0, 9007199254740991.0);
  testTrunc(-9007199254740991.0, -9007199254740991.0);
  testTrunc(0, []);
  testTrunc(1, [1]);
  testTrunc(-100, [-100.1]);
  testTrunc(-100, {toString: function() { return "-100.3"; }});
  testTrunc(10, {toString: function() { return 10.1; }});
  testTrunc(-1, {valueOf: function() { return -1.1; }});
  testTrunc(-Infinity, -Infinity);
  testTrunc(Infinity, Infinity);
  testTrunc(-Infinity, "-Infinity");
  testTrunc(Infinity, "Infinity");

  assertTrue(isNaN(Math.trunc("abc")));
  assertTrue(isNaN(Math.trunc({})));
  assertTrue(isNaN(Math.trunc([1, 1])));
}

// Test in a loop to cover the custom IC and GC-related issues.
for (var i = 0; i < 10; i++) {
  test();
  new Array(i * 10000);
}
