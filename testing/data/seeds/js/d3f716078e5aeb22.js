function number_to_string(n) {
  let v = n + 5;
  return String(v);
}

__native_PrepareFunctionForOptimization(number_to_string);
assertEquals(String(458), number_to_string(453));
__native_OptimizeFunctionOnNextCall(number_to_string);
assertEquals(String(458), number_to_string(453));
assertOptimized(number_to_string);
