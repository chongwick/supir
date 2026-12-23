(function() {
  function foo(string) { return string.startsWith('a'); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals(false, foo(''));
  assertEquals(true, foo('a'));
  assertEquals(false, foo('ba'));
  assertEquals(true, foo('abc'));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(false, foo(''));
  assertEquals(true, foo('a'));
  assertEquals(false, foo('ba'));
  assertEquals(true, foo('abc'));
  assertOptimized(foo);
})();

(function() {
  function f() { return "abc".startsWith(); }

  __native_PrepareFunctionForOptimization(f);
  assertEquals(false, f());
  assertEquals(false, f());
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(false, f());
  assertOptimized(f);
})();

(function() {
  function g(n) { return "abc".startsWith("a", n); }

  __native_PrepareFunctionForOptimization(g);
  assertEquals(true, g(-1));
  assertEquals(true, g(0));
  assertEquals(false, g(1));
  assertEquals(false, g(2));
  assertEquals(false, g(3));
  assertEquals(false, g(4));
  __native_OptimizeFunctionOnNextCall(g);
  assertEquals(true, g(-1));
  assertEquals(true, g(0));
  assertEquals(false, g(1));
  assertEquals(false, g(2));
  assertEquals(false, g(3));
  assertEquals(false, g(4));
  assertOptimized(g);
})();

(function() {
  function g(n) { return "cba".startsWith("a", n); }

  __native_PrepareFunctionForOptimization(g);
  assertEquals(false, g(-1));
  assertEquals(false, g(0));
  assertEquals(false, g(1));
  assertEquals(true, g(2));
  assertEquals(false, g(3));
  assertEquals(false, g(4));
  __native_OptimizeFunctionOnNextCall(g);
  assertEquals(false, g(-1));
  assertEquals(false, g(0));
  assertEquals(false, g(1));
  assertEquals(true, g(2));
  assertEquals(false, g(3));
  assertEquals(false, g(4));
  assertOptimized(g);
})();

(function() {
  function f(n) { return "cba".startsWith("a", n); }
  __native_PrepareFunctionForOptimization(f);
  f();
  f();
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(false, f(1073741824));
})();

(function() {
  function f(str) {
    return str.startsWith('');
  }

  __native_PrepareFunctionForOptimization(f);
  f('foo');
  f('');
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(f('foo'), true);
  assertEquals(f(''), true);
})();
