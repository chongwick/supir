function string_char_code(s, c) {
  return String.fromCharCode(73) + s.charCodeAt(1) + s.codePointAt(1);
}

__native_PrepareFunctionForOptimization(string_char_code);
assertEquals("I5530474565", string_char_code("a\u{12345}c", 1));
__native_OptimizeFunctionOnNextCall(string_char_code);
assertEquals("I5530474565", string_char_code("a\u{12345}c", 1));
assertOptimized(string_char_code);
