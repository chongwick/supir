function process(results, x) {
  results.push(x);
}
__native_NeverOptimizeFunction(process);

function testForOf(iterable) {
  let results = [];
  for (let i of iterable) {
    process(results, i);
  }
  return results;
}

__native_PrepareFunctionForOptimization(testForOf);
assertEquals([1, 2, 3], testForOf([1, 2, 3]));
assertEquals([1, 2, 3], testForOf([1, 2, 3]));

__native_OptimizeMaglevOnNextCall(testForOf);
assertEquals([1, 2, 3], testForOf([1, 2, 3]));
assertMaglevved(testForOf);
// Now create a non-array object with fast elements

const nonArray = {};
nonArray[0] = 'a';
nonArray[1] = 'b';
nonArray.length = 2;

// Get an iterator for it. The iterator is a JSArrayIterator with the
// above object as iterated_object.
const iter1 = Array.prototype.values.call(nonArray);

assertEquals(['a', 'b'], testForOf(iter1));

// Deopted because we iterated something else than an array.
assertNotMaglevved(testForOf);

// After deopt, feedback is polymorphic (array map + non-array map), so
// recompilation uses the generic fallback path and handles both without deopt.
__native_OptimizeMaglevOnNextCall(testForOf);
assertEquals([1, 2, 3], testForOf([1, 2, 3]));

const iter2 = Array.prototype.values.call(nonArray);
assertEquals(['a', 'b'], testForOf(iter2));

assertMaglevved(testForOf);
