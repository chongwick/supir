var results = [];

function testForOf(iterable) {
  results.length = 0;
  for (var i of iterable) {
    results.push(i);
  }
}

__native_CompileBaseline(testForOf);

testForOf([1, 2, 3]);
assertEquals(results, [1, 2, 3]);

testForOf([1, 2, 3].keys());
assertEquals(results, [0, 1, 2]);

testForOf([1, 2, 3].entries());
assertEquals(results, [[0, 1], [1, 2], [2, 3]]);

testForOf(new Uint8Array([1, 2, 3, 4, 5]));
assertEquals(results, [1, 2, 3, 4, 5]);

assertTrue(isBaseline(testForOf));

// Test missing 'done' property (ES6 treats missing done as falsy)
function testMissingDone(iterable) {
  let sum = 0;
  for (var i of iterable) {
    sum += i;
  }
  return sum;
}

__native_CompileBaseline(testMissingDone);

const missingDoneIterable = {
  [Symbol.iterator]() {
    let count = 0;
    const iterator = {
      next() {
        if (count++ < 3) return { value: 10 };
        return { done: true };
      }
    };
    __native_NeverOptimizeFunction(iterator.next);
    return iterator;
  }
};

testMissingDone(missingDoneIterable);
assertEquals(30, testMissingDone(missingDoneIterable));

assertTrue(isBaseline(testMissingDone));
