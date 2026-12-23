function buildWideFrame(count) {
  let preload = '';
  let integerFold = '';
  let doubleFold = '';
  for (let i = 0; i < count; ++i) {
    preload += `0.5 + (input ^ ${i});`;
    integerFold += `integer ^= (input ^ ${i});`;
    doubleFold += `double += (input ^ ${i});`;
  }
  return Function(`
    return function wide(input) {
      input |= 0;
      let result = 0;
      for (let iteration = 0; iteration < 20; ++iteration) {
        ${preload}
        let integer = 0;
        ${integerFold}
        let double = 0.5;
        ${doubleFold}
        result = (integer + double) | 0;
      }
      return result;
    };
  `)();
}

const wide = buildWideFrame(400);
__native_PrepareFunctionForOptimization(wide);
const expected = wide(1);

// Establish that Maglev really does fail on this function, otherwise the check
// below would pass vacuously.
__native_OptimizeMaglevOnNextCall(wide);
assertEquals(expected, wide(1));
assertUnoptimized(wide);

// Now let the same failure happen on a background thread.
__native_OptimizeMaglevOnNextCall(wide, 'concurrent');
assertEquals(expected, wide(1));
__native_WaitForBackgroundOptimization();
__native_FinalizeOptimization();

// The job is gone, so no tiering is in progress anymore. A leaked
// tiering_in_progress keeps kOptimizingConcurrently set here and makes every
// later tiering request for `wide` a silent no-op.
assertFalse(
    (__native_GetOptimizationStatus(wide) &
     V8OptimizationStatus.kOptimizingConcurrently) !== 0,
    'tiering_in_progress leaked by dropped background job');
