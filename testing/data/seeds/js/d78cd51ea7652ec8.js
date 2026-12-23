function foo(a) {
  var sum = 0;
  var a = [0, "a"];
  for (var i in a) {
    sum += a[i];
  }
  return sum;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals("0a", foo());
assertEquals("0a", foo());
__native_OptimizeFunctionOnNextCall(foo);
assertEquals("0a", foo());
