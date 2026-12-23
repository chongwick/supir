function test(str, x) {
  let start = x >>> 0;
  return str.startsWith("a", start);
}

__native_PrepareFunctionForOptimization(test);
test("abc", 0);
test("abc", 1);
__native_OptimizeFunctionOnNextCall(test);
test("abc", 0);
assertOptimized(test);

const kSmiMaxValue = 1073741823;
test("abc", kSmiMaxValue - 1);
assertOptimized(test);

// Smi::kMaxValue is a valid Smi and must not deopt.
test("abc", kSmiMaxValue);
assertOptimized(test);
