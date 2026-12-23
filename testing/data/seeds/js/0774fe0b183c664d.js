function h(x) {
  if (x) { willThrow(); }
  else { return 17; }
}
__native_NeverOptimizeFunction(h);

function multi_exc_f(a, b) {
  let r = a;
  try {
    r = h(a);
    return h(b) + r;
  } catch (e) {
    // Stringifying the exception for easier comparison.
    return 'abc' + e + r;
  }
}

__native_PrepareFunctionForOptimization(multi_exc_f);
assertEquals(34, multi_exc_f(0, 0)); // Won't cause an exception.
let err1 = multi_exc_f(0, 11); // Will cause an exception on the 2nd call to h.
let err2 = multi_exc_f(7, 0); // Will cause an exception on the 1st call to h.
__native_OptimizeFunctionOnNextCall(multi_exc_f);
assertEquals(34, multi_exc_f(0, 0));
assertEquals(err1, multi_exc_f(0, 11));
assertEquals(err2, multi_exc_f(7, 0));
assertOptimized(multi_exc_f);
