let triggerLazyDeopt = false;

function lazy_next() {
  this.count++;
  if (triggerLazyDeopt) {
    // Trigger a lazy deopt in the caller frame upon return!
    __native_DeoptimizeFunction(testForOfLazyDeoptNextCall);
    triggerLazyDeopt = false;
  }
  if (this.count === 4) return {done: true};
  return {value: this.count * 10, done: false}; // Sums to 60
}
// Keep next() unoptimized to ensure a clean call/return boundary
// that correctly exercises the lazy deopt continuation.
__native_NeverOptimizeFunction(lazy_next);

const iterable = {
  [Symbol.iterator]() {
    return {
      count: 0,
      next: lazy_next
    };
  }
};

function testForOfLazyDeoptNextCall() {
  let sum = 0;
  for (const x of iterable) {
    sum += x;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(testForOfLazyDeoptNextCall);
testForOfLazyDeoptNextCall();
testForOfLazyDeoptNextCall();

__native_OptimizeMaglevOnNextCall(testForOfLazyDeoptNextCall);
testForOfLazyDeoptNextCall();

triggerLazyDeopt = true;
const result = testForOfLazyDeoptNextCall();

assertUnoptimized(testForOfLazyDeoptNextCall);
assertEquals(60, result);
