(function() {
  function foo(s) { return s.slice(-1); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals('', foo(''));
  assertEquals('a', foo('a'));
  assertEquals('b', foo('ab'));
  assertEquals('c', foo('abc'));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals('', foo(''));
  assertEquals('a', foo('a'));
  assertEquals('b', foo('ab'));
  assertEquals('c', foo('abc'));
})();

(function() {
  function foo(s) { return s.slice(-1, undefined); }

  __native_PrepareFunctionForOptimization(foo);
  assertEquals('', foo(''));
  assertEquals('a', foo('a'));
  assertEquals('b', foo('ab'));
  assertEquals('c', foo('abc'));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals('', foo(''));
  assertEquals('a', foo('a'));
  assertEquals('b', foo('ab'));
  assertEquals('c', foo('abc'));
})();
