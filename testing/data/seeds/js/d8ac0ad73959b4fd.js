(function() {
  var fail;
  let count = 0;
  function bar () {
    if (count > 50) return undefined;
  }

  function soft() {
    try { fail(); } catch (e) {}
  }

  function foo(x) {
    if (x < 3) {
      bar();
      soft();
      if (x == 42) {
      }
    }
  }

  __native_PrepareFunctionForOptimization(soft);
  __native_PrepareFunctionForOptimization(foo);
  foo(0);
  foo(0);
  // This will force {bar} to inline and
  // soft deopt due to lack of comparison
  // feedback.
  __native_PrepareFunctionForOptimization(bar);
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
})();

(function() {
  function testclz(x) {
    for (var i = 0; i < 33; i++) {
      if (x & 0x80000000) return i;
      x <<= 1;
    }
    return 32;
  }

  function f() {
    assertEquals(testclz(0), 32);
  }

  __native_PrepareFunctionForOptimization(assertEquals);
  __native_PrepareFunctionForOptimization(f);
  f();
  f();
  __native_OptimizeMaglevOnNextCall(f);
  f();
})();
