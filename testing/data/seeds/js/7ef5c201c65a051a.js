(function() {
  var resolve, value;
  (new Promise(r => resolve = r)).then(v => value = v);
  function foo() { resolve(1); }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
  setTimeout(_ => assertEquals(1, value));
})();

(function() {
  var reject, value;
  (new Promise((_, r) => reject = r)).catch(v => value = v);
  function foo() { reject(1); }
  __native_PrepareFunctionForOptimization(foo);
  foo();
  foo();
  __native_OptimizeFunctionOnNextCall(foo);
  foo();
  setTimeout(_ => assertEquals(1, value));
})();

(function() {
  var value;
  function foo(x) { return new Promise((resolve, reject) => resolve(x)); }
  __native_PrepareFunctionForOptimization(foo);
  foo(1);
  foo(1);
  __native_OptimizeFunctionOnNextCall(foo);
  foo(1).then(v => value = v);
  setTimeout(_ => assertEquals(1, value));
})();

(function() {
  var value;
  function foo(x) { return new Promise((resolve, reject) => reject(x)); }
  __native_PrepareFunctionForOptimization(foo);
  foo(1).catch(() => { /* ignore */ });
  foo(1).catch(() => { /* ignore */ });
  __native_OptimizeFunctionOnNextCall(foo);
  foo(1).catch(v => value = v);
  setTimeout(_ => assertEquals(1, value));
})();
