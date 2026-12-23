function g(a) {
  a = a >>> 0;
  __native__DeoptimizeNow();
  return a;
}

function f() {
  return g(-1);
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(4294967295, f());
