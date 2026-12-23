function test_dynamic(str) {
  return str.length;
}
__native_PrepareFunctionForOptimization(test_dynamic);
assertEquals(3, test_dynamic("abc"));
assertEquals(5, test_dynamic("defgh"));
__native_OptimizeMaglevOnNextCall(test_dynamic);
assertEquals(3, test_dynamic("abc"));
assertEquals(5, test_dynamic("defgh"));

// Case 2: Optimized (should be folded)
function test_folded(b) {
  var x = 0;
  if (b) {
    x = 1;
  } else {
    x = 1;
  }
  var str = "def";
  if (x === 1) {
    str = "abc";
  } else {
    str = "defgh";
  }
  return str.length;
}
__native_PrepareFunctionForOptimization(test_folded);
test_folded(true);
test_folded(false);
__native_OptimizeMaglevOnNextCall(test_folded);
assertEquals(3, test_folded(true));
