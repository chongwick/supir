function test_helper_for_ics(func, b1, b2, b3, b4) {
  assertEquals(b1, func(.5, .5));
  assertEquals(b2, func(.5, undefined));
  assertEquals(b3, func(undefined, .5));
  assertEquals(b4, func(undefined, undefined));
}

function test_helper_for_crankshaft(func, b1, b2, b3, b4) {
  __native_PrepareFunctionForOptimization(func);
  assertEquals(b1, func(.5, .5));
  __native_OptimizeFunctionOnNextCall(func);
  assertEquals(b1, func(.5, .5));
  assertEquals(b2, func(.5, undefined));
  assertEquals(b3, func(undefined, .5));
  assertEquals(b4, func(undefined, undefined));
}

function less_1(a, b) {
  return a < b;
}

test_helper_for_ics(less_1, false, false, false, false);

function less_2(a, b) {
  return a < b;
}

test_helper_for_crankshaft(less_1, false, false, false, false);

function greater_1(a, b) {
  return a > b;
}

test_helper_for_ics(greater_1, false, false, false, false);

function greater_2(a, b) {
  return a > b;
}

test_helper_for_crankshaft(greater_1, false, false, false, false);

function less_equal_1(a, b) {
  return a <= b;
}

test_helper_for_ics(less_equal_1, true, false, false, false);

function less_equal_2(a, b) {
  return a <= b;
}

test_helper_for_crankshaft(less_equal_1, true, false, false, false);

function greater_equal_1(a, b) {
  return a >= b;
}

test_helper_for_ics(greater_equal_1, true, false, false, false);

function greater_equal_2(a, b) {
  return a >= b;
}

test_helper_for_crankshaft(greater_equal_1, true, false, false, false);

function equal_1(a, b) {
  return a == b;
}

test_helper_for_ics(equal_1, true, false, false, true);

function equal_2(a, b) {
  return a == b;
}

test_helper_for_crankshaft(equal_2, true, false, false, true);

function strict_equal_1(a, b) {
  return a === b;
}

test_helper_for_ics(strict_equal_1, true, false, false, true);

function strict_equal_2(a, b) {
  return a === b;
}

test_helper_for_crankshaft(strict_equal_2, true, false, false, true);

function not_equal_1(a, b) {
  return a != b;
}

test_helper_for_ics(not_equal_1, false, true, true, false);

function not_equal_2(a, b) {
  return a != b;
}

test_helper_for_crankshaft(not_equal_2, false, true, true, false);
