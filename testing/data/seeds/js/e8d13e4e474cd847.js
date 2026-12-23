function f(deopt, osr) {
  var result = "result";
  __native_Call(function() {}, 0, 0);
  var dummy = deopt + 0;
  for (var i = 0; osr && i < 2; i++) {
    __native_PrepareFunctionForOptimization(f);
    __native_OptimizeOsr();
  }
  return result;
}

__native_PrepareFunctionForOptimization(f);
assertEquals("result", f(3, false));
assertEquals("result", f(3, false));
__native_OptimizeFunctionOnNextCall(f);
assertEquals("result", f("foo", true));
