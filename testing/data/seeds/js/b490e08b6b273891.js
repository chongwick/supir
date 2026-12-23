let g = 0;

function test(x) {
  let count = 0;
  while(x < 1000) {
    ++g;
    ++count;
    ++x;
  }
  return count;
}

__native_PrepareFunctionForOptimization(test);
assertEquals(295, test(1000-295));
assertEquals(295, g);
__native_OptimizeFunctionOnNextCall(test);
assertEquals(731, test(1000-731));
assertEquals(295+731, g);
// Currently --turboshaft-loop-optimization triggers unconditional deopt, so we
// assume that we are back into interpreted code here.
assertUnoptimized(test);
__native_OptimizeFunctionOnNextCall(test);
assertEquals(412, test(1000-412));
assertEquals(295+731+412, g);
// This time, loop speculation should be disabled and we should end with
// optimized code.
assertOptimized(test);
