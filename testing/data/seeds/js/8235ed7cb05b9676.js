function getArgs() {
  return arguments;
}
function sum(a, b, c) {
  return a + b + c;
}
function foo(a, b, c) {
  var args = getArgs(b, c, 42);
  return sum.apply(this, args);
}

__native_PrepareFunctionForOptimization(getArgs);
__native_PrepareFunctionForOptimization(sum);
__native_PrepareFunctionForOptimization(foo);
assertEquals(47, foo(1, 2, 3));
assertEquals(47, foo(1, 2, 3));
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(47, foo(1, 2, 3));
