function deopt(x) {
  if (x) { return 42; }
  else {
    // We won't gather feedback for this during feedback collection, so
    // Maglev will generate an unconditional deopt for this branch.
    return x + 17;
  }
}

__native_PrepareFunctionForOptimization(deopt);
assertEquals(42, deopt(1));
__native_OptimizeFunctionOnNextCall(deopt);
assertEquals(42, deopt(1));
assertOptimized(deopt);
assertEquals(17, deopt(0));
assertUnoptimized(deopt);
