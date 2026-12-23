function f(x) {
  var a = [0.1, 0.2, 0.3];
  __native__DeoptimizeNow();
  return a.length;
}

__native_PrepareFunctionForOptimization(f);
assertEquals(3, f());
assertEquals(3, f());
__native_OptimizeFunctionOnNextCall(f);
assertEquals(3, f());
