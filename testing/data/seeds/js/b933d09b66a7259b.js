const resultWithGetter = {};
Object.defineProperty(resultWithGetter, 'value', {
  get: function () { }, // effectively returns undefined
});

const myIterable = {
  [Symbol.iterator]() {
    return {
      next() {
        return Object.create(resultWithGetter);
      }
    };
  }
};

function foo() {
  try {
    for (const v of myIterable) {
      String.prototype.endsWith.apply();
    }
  } catch (e) {}
}
__native_PrepareFunctionForOptimization(foo);

// Both calls are needed to repro this bug.
foo();
foo();
__native_OptimizeFunctionOnNextCall(foo);
foo();
