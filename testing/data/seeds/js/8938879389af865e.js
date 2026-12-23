(function TestWithNullPrototype() {
  function f() { return Object.create(null); }
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(undefined, f().foo);
})();

(function TestWithCustomPrototype() {
  const x = {foo: 42};  // This must be defined here for context specialization.
  function f() { return Object.create(x); }
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals(42, f().foo);
})();

(function TestWithObjectPrototype() {
  function f() { return Object.create(Object.prototype); }
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeFunctionOnNextCall(f);
  assertEquals("[object Object]", f().toString());
})();
