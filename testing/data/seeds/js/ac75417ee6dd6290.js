const iterable = {
  [Symbol.iterator]() {
    return {
      next() {
        // Implicitly returns undefined.
        // This triggers the eager deoptimization continuation which must
        // cleanly throw "Iterator result is not an object" without crashing.
      }
    };
  }
};

function test() {
  try {
    for (const x of iterable) {}
  } catch (e) {}
}

__native_PrepareFunctionForOptimization(test);
test();
test();
__native_OptimizeMaglevOnNextCall(test);
test();
