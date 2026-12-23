function foo(s, t, u, v) {
  __native_DeoptimizeFunction(bar);
  return baz();
}
function bar() {
  return foo(11);
}
function baz() {
  return foo.arguments.length == 1 && foo.arguments[0] == 11;
}

__native_PrepareFunctionForOptimization(bar);
__native_OptimizeFunctionOnNextCall(bar);
assertEquals(true, bar(12, 14));
