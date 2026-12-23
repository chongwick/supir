let deopt_now = false;

// Use a single object to guarantee a stable Map (avoids eager map deopts)
const result_obj = {
  value: 100
};
Object.defineProperty(result_obj, 'done', {
  get: function() {
    if (deopt_now) {
      // Trigger lazy deopt right here during the 'done' check
      __native_DeoptimizeFunction(testForOfDeopt);
      deopt_now = false;
      return false;
    }
    return false;
  },
  configurable: true
});

const iterable = {
  [Symbol.iterator]() {
    let count = 0;
    const iterator = {
      next() {
        if (count === 3) return {done: true};
        count++;
        return result_obj;
      }
    };
    __native_NeverOptimizeFunction(iterator.next);
    return iterator;
  }
};

function testForOfDeopt() {
  let sum = 0;
  for (const x of iterable) {
    sum += x;
  }
  return sum;
}

// 1. Warm up cleanly (3 iterations of 100 = 300)
__native_PrepareFunctionForOptimization(testForOfDeopt);
testForOfDeopt();
testForOfDeopt();

// 2. Optimize
__native_OptimizeMaglevOnNextCall(testForOfDeopt);
testForOfDeopt();

// 3. Trigger Lazy Deopt on the very first iteration of this call
deopt_now = true;
const result = testForOfDeopt();

assertUnoptimized(testForOfDeopt);
assertEquals(300, result);
