var array = [1.7, 1.7, 1.7];
var mutator = {
  [Symbol.toPrimitive]() {
    Object.defineProperties(
        array, {0: {get() {}}, 1: {get() {}}, 2: {get() {}}});

    return 0;
  }
};

assertTrue(array.includes(undefined, mutator));

function search(array, searchElement, startIndex) {
  return array.includes(searchElement, startIndex);
};
__native_PrepareFunctionForOptimization(search);
array = [1.7, 1.7, 1.7];
var not_mutator = {
  [Symbol.toPrimitive]() {
    return 0;
  }
};
assertFalse(search(array, undefined, not_mutator));
assertFalse(search(array, undefined, not_mutator));
__native_OptimizeFunctionOnNextCall(search);
assertTrue(search(array, undefined, mutator));
