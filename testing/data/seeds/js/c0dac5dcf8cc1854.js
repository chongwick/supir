function dematerialized_rest(n, ...rest) {
  if (n < 0) {
    // We won't execute this code when collecting feedback, which means that
    // Maglev will do an unconditional deopt here (and {rest} will thus have
    // no use besides the frame state for this deopt).
    n + 5;
    return rest;
  }
  return n + 2;
}

__native_PrepareFunctionForOptimization(dematerialized_rest);
assertEquals(7, dematerialized_rest(5, 2, 3));
assertEquals(7, dematerialized_rest(5, 2, 3, 4));

__native_OptimizeFunctionOnNextCall(dematerialized_rest);
assertEquals(7, dematerialized_rest(5, 2, 3));

assertEquals([2, 3, 4], dematerialized_rest(-1, 2, 3, 4));
