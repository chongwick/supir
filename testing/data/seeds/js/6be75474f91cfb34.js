function f(a) {
  let x = 2;
  let i = 0;
  if (a) {
    x += 14;
  } else {
    __native_DeoptimizeNow();
    if (a === 0) {
      // The following addition has no feedback, which will cause Maglev to
      // replace it with an unconditional deopt, thus removing one of the
      // predecessors of the while-loop header.
      x += 25;
    }
  }
  // The following loop has a Phi for `x`, which initially is seen by the graph
  // builder as having 3 predecessors. And its backedge is a Phi (that's
  // important). One of its predecessor is removed during graph building because
  // the `x += 25` is replaced by a Deopt.
  while (i < 5) {
    // We now have an Int32 use of `x`. It should be recorded as such, and
    // should be propagated upwards in the Phi inputs of `x`. However, the
    // backedge hasn't been bound yet, so we should skip it. Note that the
    // backedge is at offset 1 rather than 2 because we've reduced the number
    // of predecessors of `x`.
    x ^ 2;
    x = a ? i - 2 : 8;
    i++;
  }
}

__native_PrepareFunctionForOptimization(f);
f(1);
__native_OptimizeMaglevOnNextCall(f);
f(1);
// We now cause `f` to deopt so that it can be re-optimized, ideally using the
// same zone as before (which is thus not 0-initialized anymore but rather
// filled with old garbage in release mode, and filled with non-zero invalid
// pointers in debug mode (something like 0xcdcdcdcdcdcdcdcd).
f();

__native_OptimizeMaglevOnNextCall(f);
f(1);
