function f(x) {
  var s = x ? "0" : "1";
  return 1 + Number(s);
}

__native_PrepareFunctionForOptimization(f);
f(0);
f(0);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(2, f(0));
