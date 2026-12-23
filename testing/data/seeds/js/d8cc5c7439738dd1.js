function charCodeAt(s, i) {
  return s.charCodeAt(i);
}
function a(s, i) {
  return charCodeAt(s, i);
}
function b(s, i) {
  return charCodeAt(s, i);
}

__native_PrepareFunctionForOptimization(charCodeAt);
__native_PrepareFunctionForOptimization(a);
__native_PrepareFunctionForOptimization(b);
assertEquals(97, a('abc', 0));
assertEquals(98, b('abc', 1));
__native_OptimizeFunctionOnNextCall(a);
assertEquals(97, a('abc', 0));
__native_OptimizeFunctionOnNextCall(b);
assertEquals(98, b('abc', 1));
assertOptimized(a);
assertOptimized(b);

// Both a and b deopt on the same call site.
assertEquals(NaN, a('abc', 3));
assertUnoptimized(a);
assertEquals(NaN, b('abc', 3));
assertUnoptimized(b);

// The call site is still inlined, with an in-bounds check that does not
// deopt; a non-Smi index is a deopt that a non-inlined call would not have.
__native_PrepareFunctionForOptimization(a);
__native_OptimizeFunctionOnNextCall(a);
assertEquals(NaN, a('abc', 3));
assertOptimized(a);
assertEquals(98, a('abc', 1.5));
assertUnoptimized(a);
