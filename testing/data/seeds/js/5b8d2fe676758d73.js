function substringLength(s, a, b) {
  return s.substring(a, b).length;
}

function substrLength(s, a, n) {
  return s.substr(a, n).length;
}

function check(f, expected, ...args) {
  assertEquals(expected, f(...args));
}

function test(optimize) {
  __native_PrepareFunctionForOptimization(substringLength);
  __native_PrepareFunctionForOptimization(substrLength);
  substringLength('abcdef', 1, 3);
  substrLength('abcdef', 1, 3);
  optimize(substringLength);
  optimize(substrLength);

  check(substringLength, 2, 'abcdef', 1, 3);
  check(substringLength, 0, 'abcdef', 4, 4);
  check(substringLength, 6, 'abcdef', 0, 6);
  // Swapped and clamped bounds.
  check(substringLength, 3, 'abcdef', 5, 2);
  check(substringLength, 6, 'abcdef', -3, 99);
  check(substringLength, 0, 'abcdef', 99, 100);
  check(substringLength, 0, '', 0, 1);
  // A two-byte string.
  check(substringLength, 2, 'ሴ噸骼', 1, 3);

  check(substrLength, 3, 'abcdef', 1, 3);
  check(substrLength, 2, 'abcdef', -2, 5);
  check(substrLength, 0, 'abcdef', 2, -1);
  check(substrLength, 0, 'abcdef', 9, 1);
  check(substrLength, 6, 'abcdef', -99, 99);
}

test(f => __native_OptimizeMaglevOnNextCall(f));
__native_DeoptimizeFunction(substringLength);
__native_DeoptimizeFunction(substrLength);
test(f => __native_OptimizeFunctionOnNextCall(f));
