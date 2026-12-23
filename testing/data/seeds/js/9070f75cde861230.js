Object.prototype[1] = 'element';

// Use a non-optimized function to process the iterated value to ensure we
// don't deopt for spurious reasons (e.g., unexpected value in operations
// used for processing).
function process(results, x) {
  results.push(x);
}
__native_NeverOptimizeFunction(process);

function testForOf(iterable) {
  let results = [];
  for (var i of iterable) {
    process(results, i);
  }
  return results;
}

__native_PrepareFunctionForOptimization(testForOf);
assertEquals([1, 'element', 3], testForOf([1, , 3]));
assertEquals([1, 'element', 3], testForOf([1, , 3]));

__native_OptimizeMaglevOnNextCall(testForOf);
assertEquals([1, 'element', 3], testForOf([1, , 3]));
assertMaglevved(testForOf);
