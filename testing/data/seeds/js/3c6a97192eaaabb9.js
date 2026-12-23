function bar() {
  return foo.arguments[0] + foo.arguments[0] + foo.arguments[1].x + foo.arguments[1].x;
}
__native_NeverOptimizeFunction(bar);

function foo(x, y) {
  return bar();
}

function main(a, b) {
  let s = a + b;
  let o = { x : a };
  return foo(s, o, s, o);
}

__native_PrepareFunctionForOptimization(foo);
__native_PrepareFunctionForOptimization(main);
assertEquals("ababaa", main("a", "b"));
assertEquals("ababaa", main("a", "b"));

__native_OptimizeFunctionOnNextCall(main);
assertEquals("ababaa", main("a", "b"));
