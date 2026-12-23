function h(x) {
  if (x) { willThrow(); }
  else { return 17; }
}
__native_NeverOptimizeFunction(h);

function exc_f(a) {
  try {
    return h(a);
  } catch (e) {
    // Stringifying the exception for easier comparison.
    return 'abc' + e;
  }
}

__native_PrepareFunctionForOptimization(exc_f);
assertEquals(17, exc_f(0));
let err = exc_f(1); // Will cause an exception.
__native_OptimizeFunctionOnNextCall(exc_f);
assertEquals(17, exc_f(0));
assertEquals(err, exc_f(1));
assertOptimized(exc_f);
