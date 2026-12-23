var s = "12345";

(function() {
  function foo() { return s[5]; }

  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
  assertOptimized(foo);
})();

(function() {
  function foo(i) { return s[i]; }

  __native_PrepareFunctionForOptimization(foo);
  foo(0);
  foo(1);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(5);
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(5);
  assertOptimized(foo);
})();

(function() {
  function foo(s) { return s[5]; }

  __native_PrepareFunctionForOptimization(foo);
  foo(s);
  foo(s);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(s);
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(s);
  assertOptimized(foo);
})();

(function() {
  function foo(s, i) { return s[i]; }

  __native_PrepareFunctionForOptimization(foo);
  foo(s, 0);
  foo(s, 1);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(s, 5);
  __native_PrepareFunctionForOptimization(foo);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(s, 5);
  assertOptimized(foo);
})();
