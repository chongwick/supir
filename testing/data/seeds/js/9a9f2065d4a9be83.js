(function() {
  function foo(p) { return p.catch(); }
  __native_PrepareFunctionForOptimization(foo);
  foo(Promise.resolve(1));
  foo(Promise.resolve(1));
  __native_OptimizeFunctionOnNextCall(foo);
  foo(Promise.resolve(1));
})();

(function() {
  function foo(p) { return p.catch(foo); }
  __native_PrepareFunctionForOptimization(foo);
  foo(Promise.resolve(1));
  foo(Promise.resolve(1));
  __native_OptimizeFunctionOnNextCall(foo);
  foo(Promise.resolve(1));
})();

(function() {
  function foo(p) { return p.catch(foo, undefined); }
  __native_PrepareFunctionForOptimization(foo);
  foo(Promise.resolve(1));
  foo(Promise.resolve(1));
  __native_OptimizeFunctionOnNextCall(foo);
  foo(Promise.resolve(1));
})();
