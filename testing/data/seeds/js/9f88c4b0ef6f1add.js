function get_iterator(o) {
  try {
    [a] = o;
    return a;
  } catch (e) {
    return e;
  }
}

__native_PrepareFunctionForOptimization(get_iterator);
const error1 = get_iterator(true);
const error2 = get_iterator(42);
const val1 = get_iterator([17]);
__native_OptimizeFunctionOnNextCall(get_iterator);
assertEquals(error1.message, get_iterator(true).message);
assertEquals(error2.message, get_iterator(42).message);
assertEquals(val1, get_iterator([17]));
