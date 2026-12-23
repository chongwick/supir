function* opt() {
  // The for loop to generate a SwitchOnSmiNoFeedback with holes
  // at the end since yield will be eliminated.
  for (;;)
    if (true) {
    } else {
      yield;
    }

  // Another loop to force more holes in the constant pool to
  // verify if bounds checks works when iterating over the jump
  // table.
  for (;;)
    if (true) {
    } else {
      yield;
    }
};
__native_PrepareFunctionForOptimization(opt);
opt();
// Optimize function to trigger the iteration over jump
// table.
__native_OptimizeFunctionOnNextCall(opt);
opt();
assertOptimized(opt);
