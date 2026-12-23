function foo(s) {
  __native_DeoptimizeFunction(bar);
  var x = 12;
  return s + x;
}

function bar(s, t) {
  return foo(s);
}

__native_PrepareFunctionForOptimization(bar);
__native_OptimizeFunctionOnNextCall(bar);
assertEquals(13, bar(1, 2));
