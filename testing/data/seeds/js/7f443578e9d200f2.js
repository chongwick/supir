function bar(s, t, u, v) { return arguments; }
function foo(s, t) {
  var args = bar(s);
  return args.length == 1 && args[0] == 11;
}

__native_PrepareFunctionForOptimization(foo);
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(true, foo(11));
