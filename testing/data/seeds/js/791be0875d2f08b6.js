function createExpandingString(length) {
    return '\u00df'.repeat(length);
}

function convertCaseOptimized(str) {
    return str.toUpperCase();
}

__native_PrepareFunctionForOptimization(convertCaseOptimized);
convertCaseOptimized(createExpandingString(10));
__native_OptimizeFunctionOnNextCall(convertCaseOptimized);
assertThrows(() => convertCaseOptimized(createExpandingString(0x0FFFFFFF)));
