function charCodeAt(idx) {
  return "abc".charCodeAt(idx);
}

__native_PrepareFunctionForOptimization(charCodeAt);
assertSame(97, charCodeAt(0.0));
__native_OptimizeFunctionOnNextCall(charCodeAt);
assertSame(97, charCodeAt(0.0));
assertOptimized(charCodeAt);

// Using max-uint32+1 as index. This should trigger a deopt (and should
// definitely not wrap around and be considered as 0!).
assertSame(NaN, charCodeAt(4294967296));
assertUnoptimized(charCodeAt);
