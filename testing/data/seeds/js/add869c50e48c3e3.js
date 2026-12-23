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
testForOf([1, 2, 3]);

__native_OptimizeMaglevOnNextCall(testForOf);
testForOf([1, 2, 3]);

assertMaglevved(testForOf);

// Create a fake itertor. Its next method is JSArrayIterator::next, but it is
// not a JSArrayIterator.
let fake = {
  next: [][Symbol.iterator]().next,
  [Symbol.iterator]() { return this; }
};

assertThrows(() => testForOf(fake), TypeError);
assertNotMaglevved(testForOf);
