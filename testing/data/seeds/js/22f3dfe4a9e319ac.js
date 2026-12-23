function createExpandingString(length) {
  return '\u00df'.repeat(length);
}

function convertCaseOptimized(str) {
  try {
    return str.toUpperCase();
  } catch(e) {
    return 42;
  }
}

__native_PrepareFunctionForOptimization(convertCaseOptimized);
assertEquals("SSSSSS", convertCaseOptimized(createExpandingString(3)));
__native_OptimizeFunctionOnNextCall(convertCaseOptimized);
const throwingLength = Math.floor(__native_StringMaxLength() / 2) + 1;
assertEquals(42, convertCaseOptimized(createExpandingString(throwingLength)));
