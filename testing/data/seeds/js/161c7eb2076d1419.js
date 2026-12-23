function foo() {
  var a = [0];
  result = 0;
  for (var i = 0; i < 4; i++) {
    result += a.length;
    a.shift();
  }
  return result;
};
__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo());
assertEquals(1, foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo());
