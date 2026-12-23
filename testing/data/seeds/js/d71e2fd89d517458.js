function h(x) {
  if (x) { willThrow(); }
  else { return 17; }
}
__native_NeverOptimizeFunction(h);

function f(a, b) {
  let r = a;
  try {
    r = h(a);
    return h(b) + r;
  } catch {
    return r * b;
  }
}

__native_PrepareFunctionForOptimization(f);
assertEquals(34, f(0, 0)); // Won't cause an exception
assertEquals(187, f(0, 11)); // Will cause an exception on the 2nd call to h
assertEquals(0, f(7, 0)); // Will cause an exception on the 1st call to h
__native_OptimizeFunctionOnNextCall(f);
assertEquals(34, f(0, 0));
assertEquals(187, f(0, 11));
assertEquals(0, f(7, 0));
assertOptimized(f);
