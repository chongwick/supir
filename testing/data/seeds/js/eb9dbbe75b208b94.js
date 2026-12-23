(function() {
  let captured = 0;

  function get_builtin() {
    for (let i = 0; i < 5; i++);
    captured++;
    return BigInt;
  }
  function mycall(f, x) { captured++; return f(x); }
  function foo(x) { return mycall(get_builtin(), x); }

  __native_PrepareFunctionForOptimization(get_builtin);
  __native_PrepareFunctionForOptimization(mycall);
  __native_PrepareFunctionForOptimization(foo);

  assertEquals(1n, foo(1));
  assertEquals(2n, foo(2));

  mycall(() => 0n, 0);

  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(3n, foo(3));
  assertEquals(4n, foo(4));
  assertOptimized(foo);
})();
