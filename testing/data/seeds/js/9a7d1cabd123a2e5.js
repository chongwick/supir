function string_char_at(s) {
  return s.charAt(2);
}

__native_PrepareFunctionForOptimization(string_char_at);
assertEquals("c", string_char_at("abcdef"));
__native_OptimizeFunctionOnNextCall(string_char_at);
assertEquals("c", string_char_at("abcdef"));
assertOptimized(string_char_at);
