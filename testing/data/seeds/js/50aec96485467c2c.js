function inverted_index() {
  return ~1;
}

__native_NeverOptimizeFunction(inverted_index);

function crash(array) {
  return array[~inverted_index()] = 2;
};
__native_PrepareFunctionForOptimization(crash);
assertEquals(2, crash(new Array(1)));
assertEquals(2, crash(new Array(1)));
__native_OptimizeFunctionOnNextCall(crash);
assertEquals(2, crash(new Array(1)));
