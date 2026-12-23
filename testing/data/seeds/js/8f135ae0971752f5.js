function equal(o1, o2) {
  return o1 == o2;
};
__native_PrepareFunctionForOptimization(equal);
var a = 'abc';
var b = "abc";
equal(a, b);
equal(a, b);
__native_OptimizeFunctionOnNextCall(equal);
assertTrue(equal(1.3, 1.3));
