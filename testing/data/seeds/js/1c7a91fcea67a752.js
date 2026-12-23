var results = [];

function testForOf(iterable) {
  results.length = 0;
  for (var i of iterable) {
    results.push(i);
  }
}

__native_PrepareFunctionForOptimization(testForOf);
for (let i = 0; i < 2; i++) {
  testForOf([100, 200, 300]);
  testForOf([100, 200, 300].keys());
  testForOf([100, 200, 300].entries());
  testForOf(new Uint8Array([100, 200, 300, 400, 500]));
}


__native_OptimizeFunctionOnNextCall(testForOf);
testForOf([1, 2, 3]);
assertEquals(results, [1, 2, 3]);


testForOf([1, 2, 3].keys());
assertEquals(results, [0, 1, 2]);


testForOf([1, 2, 3].entries());
assertEquals(results, [[0, 1], [1, 2], [2, 3]]);

testForOf(new Uint8Array([1, 2, 3, 4, 5]));
assertEquals(results, [1, 2, 3, 4, 5]);

assertOptimized(testForOf);

// Test missing 'done' property (ES6 treats missing done as falsy)
function testMissingDone(iterable) {
  let sum = 0;
  for (var i of iterable) {
    sum += i;
  }
  return sum;
}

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

__native_PrepareFunctionForOptimization(testMissingDone);
for (let i = 0; i < 2; i++) {
  testMissingDone(missingDoneIterable);
}

__native_OptimizeFunctionOnNextCall(testMissingDone);
testMissingDone(missingDoneIterable);
assertEquals(30, testMissingDone(missingDoneIterable));

assertOptimized(testMissingDone);
