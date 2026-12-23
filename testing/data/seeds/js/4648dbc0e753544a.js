let deopt_now = false;

const proto = {
  done: false
};

Object.defineProperty(proto, 'value', {
  get: function() {
    if (deopt_now) {
     // Trigger lazy deopt right here during the 'value' check
     __native_DeoptimizeFunction(testForOfDeopt);
     deopt_now = false;
     }
    return 42;
  },
  configurable: true
});

const iterable = {
  [Symbol.iterator]() {
    let count = 0;
    deopt_now = false;
    const iterator = {
      next() {
        count++;
        if (count === 3) {
          // Trigger deopt on the 3rd iteration.
          deopt_now = true;
        }
        if (count > 3) {
          return {done: true};
        }
        return Object.create(proto);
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

__native_PrepareFunctionForOptimization(testForOfDeopt);
testForOfDeopt();
testForOfDeopt();

__native_OptimizeMaglevOnNextCall(testForOfDeopt);

const result = testForOfDeopt();
assertUnoptimized(testForOfDeopt);
assertEquals(126, result);
