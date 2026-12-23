function checkOptimizedPair(omitted, explicit, expected, nextExpected) {
  __native_PrepareFunctionForOptimization(omitted);
  __native_PrepareFunctionForOptimization(explicit);
  assertEquals(expected, omitted([42]));
  assertEquals(expected, explicit([42]));
  __native_OptimizeFunctionOnNextCall(omitted);
  __native_OptimizeFunctionOnNextCall(explicit);
  assertEquals(expected, omitted([42]));
  assertEquals(expected, explicit([42]));
  assertOptimized(omitted);
  assertOptimized(explicit);
  assertEquals(nextExpected, omitted([99]));
  assertEquals(nextExpected, explicit([99]));
  assertOptimized(omitted);
  assertOptimized(explicit);
}

function atOmitted(array) {
  return array.at();
}

function atUndefined(array) {
  return array.at(undefined);
}

checkOptimizedPair(atOmitted, atUndefined, 42, 99);
assertEquals(undefined, atOmitted([]));
assertEquals(undefined, atUndefined([]));
assertOptimized(atOmitted);
assertOptimized(atUndefined);

function indexOfOmitted(array) {
  return array.indexOf(42);
}

function indexOfUndefined(array) {
  return array.indexOf(42, undefined);
}

checkOptimizedPair(indexOfOmitted, indexOfUndefined, 0, -1);

function includesOmitted(array) {
  return array.includes(42);
}

function includesUndefined(array) {
  return array.includes(42, undefined);
}

checkOptimizedPair(includesOmitted, includesUndefined, true, false);
