function bar() {
  return foo.arguments[0] + foo.arguments[0];
}
__native_NeverOptimizeFunction(bar);

function foo(x) {
  return bar();
}

function main(a, b) {
  let s = a + b;
  return foo(s, s);
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(main);
assertEquals("abab", main("a", "b"));
assertEquals("abab", main("a", "b"));

__native_OptimizeFunctionOnNextCall(main);
assertEquals("abab", main("a", "b"));
