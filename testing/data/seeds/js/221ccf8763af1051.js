function test_string_starts_with(str, search) {
  return str.startsWith(search);
}



__native_PrepareFunctionForOptimization(test_string_starts_with);
assertTrue(test_string_starts_with("seokho", 'se'));
assertFalse(test_string_starts_with("seokho", 'dev'));

__native_OptimizeFunctionOnNextCall(test_string_starts_with);

assertTrue(test_string_starts_with("seokho", 'se'));
assertFalse(test_string_starts_with("seokho", 'dev'));

assertOptimized(test_string_starts_with);


function test_string_starts_with_pos(str, search, pos) {
  return str.startsWith(search, pos);
}

__native_PrepareFunctionForOptimization(test_string_starts_with_pos);
assertTrue(test_string_starts_with_pos("seokho", 'ho', 4));
assertFalse(test_string_starts_with_pos("seokho", 'seok', 4));

__native_OptimizeFunctionOnNextCall(test_string_starts_with_pos);
assertTrue(test_string_starts_with_pos("seokho", 'ho', 4));
assertFalse(test_string_starts_with_pos("seokho", 'seok', 4));

assertOptimized(test_string_starts_with_pos);
