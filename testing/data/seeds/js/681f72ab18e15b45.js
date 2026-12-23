var test_id = 0;

function testCeil(expect, input) {
  var test = new Function('n',
                          '"' + (test_id++) + '";return Math.ceil(n)');
  __native_PrepareFunctionForOptimization(test);
  assertEquals(expect, test(input));
  assertEquals(expect, test(input));
  assertEquals(expect, test(input));
  __native_OptimizeFunctionOnNextCall(test);
  assertEquals(expect, test(input));

  var test_double_input = new Function(
      'n',
      '"' + (test_id++) + '";return Math.ceil(+n)');
  __native_PrepareFunctionForOptimization(test_double_input);
  assertEquals(expect, test_double_input(input));
  assertEquals(expect, test_double_input(input));
  assertEquals(expect, test_double_input(input));
  __native_OptimizeFunctionOnNextCall(test_double_input);
  assertEquals(expect, test_double_input(input));

  var test_double_output = new Function(
      'n',
      '"' + (test_id++) + '";return Math.ceil(n) + -0.0');
  __native_PrepareFunctionForOptimization(test_double_output);
  assertEquals(expect, test_double_output(input));
  assertEquals(expect, test_double_output(input));
  assertEquals(expect, test_double_output(input));
  __native_OptimizeFunctionOnNextCall(test_double_output);
  assertEquals(expect, test_double_output(input));

  var test_via_floor = new Function(
      'n',
      '"' + (test_id++) + '";return -Math.floor(-n)');
  __native_PrepareFunctionForOptimization(test_via_floor);
  assertEquals(expect, test_via_floor(input));
  assertEquals(expect, test_via_floor(input));
  assertEquals(expect, test_via_floor(input));
  __native_OptimizeFunctionOnNextCall(test_via_floor);
  assertEquals(expect, test_via_floor(input));

  if (input <= 0) {
    var test_via_trunc = new Function(
        'n',
        '"' + (test_id++) + '";return Math.trunc(n)');
    __native_PrepareFunctionForOptimization(test_via_trunc);
    assertEquals(expect, test_via_trunc(input));
    assertEquals(expect, test_via_trunc(input));
    assertEquals(expect, test_via_trunc(input));
    __native_OptimizeFunctionOnNextCall(test_via_trunc);
    assertEquals(expect, test_via_trunc(input));
  }
}

function test() {
  testCeil(0, 0);
  testCeil(+0, +0);
  testCeil(-0, -0);
  testCeil(1, 0.49999);
  testCeil(1, 0.6);
  testCeil(1, 0.5);
  testCeil(-0, -0.1);
  testCeil(-0, -0.5);
  testCeil(-0, -0.6);
  testCeil(-1, -1.6);
  testCeil(-0, -0.50001);
  testCeil(Infinity, Infinity);
  testCeil(-Infinity, -Infinity);
}


// Test in a loop to cover the custom IC and GC-related issues.
for (var i = 0; i < 10; i++) {
  test();
  new Array(i * 10000);
}
