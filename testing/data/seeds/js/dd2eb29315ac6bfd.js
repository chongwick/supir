function rest_len(a, ...rest) {
  return rest.length;
}

__native_PrepareFunctionForOptimization(rest_len);
assertEquals(4, rest_len("a", 1, {}, 15.25, []));
__native_OptimizeFunctionOnNextCall(rest_len);
assertEquals(4, rest_len("a", 1, {}, 15.25, []));
assertOptimized(rest_len);
