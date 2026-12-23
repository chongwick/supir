function f(short_str, long_str) {
  let cons_str = short_str + long_str;
  let seq_str = short_str + 'cd';
  if (seq_str == 'abcdcd') {
    return cons_str.length;
  } else {
    return seq_str[2];
  }
}

__native_PrepareFunctionForOptimization(f);
assertEquals(19, f("abcd", "abcdefghijklmno"));
assertEquals("c", f("abcde", "abcdefghijklmno"));
__native_OptimizeMaglevOnNextCall(f);
assertEquals(19, f("abcd", "abcdefghijklmno"));
assertEquals("c", f("abcde", "abcdefghijklmno"));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(19, f("abcd", "abcdefghijklmno"));
assertEquals("c", f("abcde", "abcdefghijklmno"));
assertOptimized(f);
