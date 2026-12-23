(function() {
  const p = Promise.resolve(1);
  function foo(p) { return p.then(); }
  __native_PrepareFunctionForOptimization(foo);
  foo(p);
  foo(p);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(p);
})();

(function() {
  const p = Promise.resolve(1);
  function foo(p) { return p.then(x => x); }
  __native_PrepareFunctionForOptimization(foo);
  foo(p);
  foo(p);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(p);
})();

(function() {
  const p = Promise.resolve(1);
  function foo(p) { return p.then(x => x, y => y); }
  __native_PrepareFunctionForOptimization(foo);
  foo(p);
  foo(p);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(p);
})();

(function() {
  const p = Promise.resolve(1);
  function foo(p, f) { return p.then(f, f); }
  __native_PrepareFunctionForOptimization(foo);
  foo(p, x => x);
  foo(p, x => x);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(p, x => x);
})();

(function() {
  const p = Promise.resolve(1);
  function foo(p, f) { return p.then(f, f).then(f, f); }
  __native_PrepareFunctionForOptimization(foo);
  foo(p, x => x);
  foo(p, x => x);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(p, x => x);
})();
