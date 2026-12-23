(function() {
  const p = Promise.resolve(1);
  function foo(p) { return p.finally(); }
  __native_PrepareFunctionForOptimization(foo);
  foo(p);
  foo(p);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(p);
})();

(function() {
  const p = Promise.resolve(1);
  function foo(p) { return p.finally(x => x); }
  __native_PrepareFunctionForOptimization(foo);
  foo(p);
  foo(p);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(p);
})();

(function() {
  const p = Promise.resolve(1);
  function foo(p, f) { return p.finally(f); }
  __native_PrepareFunctionForOptimization(foo);
  foo(p, x => x);
  foo(p, x => x);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(p, x => x);
})();

(function() {
  const p = Promise.resolve(1);
  function foo(p, f) { return p.finally(f).finally(f); }
  __native_PrepareFunctionForOptimization(foo);
  foo(p, x => x);
  foo(p, x => x);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(p, x => x);
})();
