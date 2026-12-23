function testForOf(iterable) {
  let results = [];
  let resultsIx = 0;
  for (var i of iterable) {
    // Don't use Array.p.push since it does its own speculative optimizations.
    results[resultsIx++] = i;
  }
  return results;
}

__native_PrepareFunctionForOptimization(testForOf);
assertEquals([1, undefined, 3], testForOf([1, , 3]));
assertEquals([1, undefined, 3], testForOf([1, , 3]));

__native_OptimizeMaglevOnNextCall(testForOf);
assertEquals([1, undefined, 3], testForOf([1, , 3]));
assertMaglevved(testForOf);

// Invalidate NoElementsProtector after optimizing.
Object.prototype[1] = 'element';

assertEquals([1, 'element', 3], testForOf([1, , 3]));
assertNotMaglevved(testForOf);
