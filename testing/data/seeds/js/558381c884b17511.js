function process(results, x, arrayToTransition) {
  results.push(x);
  if (x === 1 && arrayToTransition) {
    // Transition the array from PACKED_SMI_ELEMENTS to PACKED_DOUBLE_ELEMENTS
    arrayToTransition[1] = 1.5;
  }
}
__native_NeverOptimizeFunction(process);

function testForOf(iterable, arrayToTransition) {
  let results = [];
  for (var i of iterable) {
    process(results, i, arrayToTransition);
  }
  return results;
}

__native_PrepareFunctionForOptimization(testForOf);
testForOf([1, 2, 3], null);
testForOf([1, 2, 3], null);

__native_OptimizeMaglevOnNextCall(testForOf);
testForOf([1, 2, 3], null);

assertMaglevved(testForOf);

// Run with an array that we will transition during iteration.
let transitionMe = [1, 2, 3];
let results = testForOf(transitionMe, transitionMe);

// Ensure we got the correct results despite the transition and deopt.
// The elements should be:
// 1st iteration: 1 (before transition)
// 2nd iteration: 1.5 (after transition, loaded as double)
// 3rd iteration: 3
assertEquals(results, [1, 1.5, 3]);

// It should have deoptimized because the map changed.
assertNotMaglevved(testForOf);
