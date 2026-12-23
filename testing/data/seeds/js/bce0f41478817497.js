function foo(s) { return arguments; }
function bar(s, t) {
  var args = foo(s, t, 13);
  return args.length == 3 &&
         args[0] == 11 &&
         args[1] == 12 &&
         args[2] == 13;
}

__native_PrepareFunctionForOptimization(bar);
__native_OptimizeFunctionOnNextCall(bar);
assertEquals(true, bar(11, 12));
