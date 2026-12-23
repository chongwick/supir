function dematerialized_object(n) {
  let o = { x : 42 };
  if (n < 0) {
    // We won't execute this code when collecting feedback, which means that
    // Maglev will do an unconditional deopt here.
    n + 5;
    return o;
  }
  o.x = 17;
  if (n == 1) {
    // We won't execute this code when collecting feedback, which means that
    // Maglev will do an unconditional deopt here.
    n + 5;
    return o;
  }
  return n + 2;
}

__native_PrepareFunctionForOptimization(dematerialized_object);
assertEquals(7, dematerialized_object(5));
assertEquals(7, dematerialized_object(5));

__native_OptimizeFunctionOnNextCall(dematerialized_object);
assertEquals(7, dematerialized_object(5));

assertEquals({x : 42}, dematerialized_object(-1));

__native_ClearFunctionFeedback(dematerialized_object);
__native_PrepareFunctionForOptimization(dematerialized_object);
assertEquals(7, dematerialized_object(5));
assertEquals(7, dematerialized_object(5));

__native_OptimizeFunctionOnNextCall(dematerialized_object);
assertEquals(7, dematerialized_object(5));

assertEquals({x : 17}, dematerialized_object(1));
