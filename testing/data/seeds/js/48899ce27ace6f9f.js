function createExpandingString(length) {
  return '\u0130'.repeat(length);
}

function convertCaseOptimized(str) {
  try {
    return str.toLowerCase();
  } catch(e) {
    return 42;
  }
}

__native_PrepareFunctionForOptimization(convertCaseOptimized);
assertEquals("i\u0307i\u0307i\u0307", convertCaseOptimized(createExpandingString(3)));
__native_OptimizeFunctionOnNextCall(convertCaseOptimized);
const throwingLength = Math.floor(__native_StringMaxLength() / 2) + 1;
assertEquals(42, convertCaseOptimized(createExpandingString(throwingLength)));
