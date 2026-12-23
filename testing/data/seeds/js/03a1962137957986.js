function foo(word, nBits) {
  return word[1] >>> nBits | word[0] << 32 - nBits;
};
__native_PrepareFunctionForOptimization(foo);
word = [0x1001, 0];

var expected = foo(word, 1);
foo(word, 1);
__native_OptimizeFunctionOnNextCall(foo);
var optimized = foo(word, 1);
assertEquals(expected, optimized);
