function f() {
  var x = new Array(2);
  x[0] = 23.1234;
  x[1] = 25.1234;
  __native_DeoptimizeNow();
  return x[0];
}

__native_PrepareFunctionForOptimization(f);
assertEquals(f(), 23.1234);
assertEquals(f(), 23.1234);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(f(), 23.1234);
