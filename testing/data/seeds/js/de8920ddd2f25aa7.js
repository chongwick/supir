function foo(deopt, x) {
  x = x >>> 0;
  return deopt ? Math.max(x) : x;
}

function bar(deopt) {
  return foo(deopt, 4294967295);
};

__native_PrepareFunctionForOptimization(bar);
__native_PrepareFunctionForOptimization(foo);
bar(false);
__native_OptimizeFunctionOnNextCall(bar);
// bar will bailout because of insufficient type feedback for generic named
// access. The HeapNumber should be correctly rematerialized in deoptimzer.
assertEquals(4294967295, bar(true));
