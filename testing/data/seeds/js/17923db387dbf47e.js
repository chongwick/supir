let n = 5;
n = 2; // Making {n} not constant.

function dematerialized_arguments() {
  let args = arguments;
  if (n < 0) {
    // We won't execute this code when collecting feedback, which means that
    // Maglev will do an unconditional deopt here (and {args} will thus have no
    // use besides the frame state for this deopt).
    n + 5;
    return args;
  }
  return n + 2;
}

__native_PrepareFunctionForOptimization(dematerialized_arguments);
n = 5;
assertEquals(7, dematerialized_arguments(2, 3));
assertEquals(7, dematerialized_arguments(2, 3, 4, 9));

__native_OptimizeFunctionOnNextCall(dematerialized_arguments);
assertEquals(7, dematerialized_arguments(2, 3));

n = -1;
assertEquals([2, 3, 4, 9], [... dematerialized_arguments(2, 3, 4, 9)]);
