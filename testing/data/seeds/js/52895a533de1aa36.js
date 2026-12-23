(function TestNonLoopyLoop() {
  function f() {
    do {
      __native_OptimizeOsr();
      return 23;
    } while(false)
  }
  __native_PrepareFunctionForOptimization(f);
  assertEquals(23, f());
  __native_PrepareFunctionForOptimization(f);
  assertEquals(23, f());
})();

(function TestNonLoopyGenerator() {
  function* g() {
    do {
      __native_OptimizeOsr();
      yield 23;
      yield 42;
    } while(false)
    return 999;
  }
  __native_PrepareFunctionForOptimization(g);
  var gen = g();
  assertEquals({ value:23, done:false }, gen.next());
  assertEquals({ value:42, done:false }, gen.next());
  assertEquals({ value:999, done:true }, gen.next());
})();
