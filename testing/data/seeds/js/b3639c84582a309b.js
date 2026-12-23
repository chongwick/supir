function assertFulfilledWith(expected, thenable) {
  assertPromiseResult(thenable, v => assertEquals(expected, v));
}

(function() {
  function foo() { return Promise.resolve(); }
  __native_PrepareFunctionForOptimization(foo);
  assertFulfilledWith(undefined, foo());
  assertFulfilledWith(undefined, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertFulfilledWith(undefined, foo());
})();

(function() {
  function foo(x) { return Promise.resolve(x); }
  __native_PrepareFunctionForOptimization(foo);
  assertFulfilledWith(3, foo(3));
  assertFulfilledWith(3, foo(3));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFulfilledWith(3, foo(3));
})();

(function() {
  function foo(x, y) { return Promise.resolve(x, y); }
  __native_PrepareFunctionForOptimization(foo);
  assertFulfilledWith(1, foo(1, 0));
  assertFulfilledWith(2, foo(2, 1));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFulfilledWith(3, foo(3, 2));
})();

(function() {
  function foo(x) { return Promise.resolve({x}); }
  __native_PrepareFunctionForOptimization(foo);
  assertFulfilledWith({x:1}, foo(1));
  assertFulfilledWith({x:2}, foo(2));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFulfilledWith({x:3}, foo(3));
})();

(function() {
  function foo(x) { return Promise.resolve(Promise.resolve(x)); }
  __native_PrepareFunctionForOptimization(foo);
  assertFulfilledWith(null, foo(null));
  assertFulfilledWith('a', foo('a'));
  __native_OptimizeFunctionOnNextCall(foo);
  assertFulfilledWith(42, foo(42));
})();

(function() {
  const thenable = new class Thenable {
    then(fulfill, reject) {
      fulfill(1);
    }
  };
  function foo() { return Promise.resolve(thenable); }
  __native_PrepareFunctionForOptimization(foo);
  assertFulfilledWith(1, foo());
  assertFulfilledWith(1, foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertFulfilledWith(1, foo());
})();

(function() {
  const MyPromise = class MyPromise extends Promise {};

  (function() {
    function foo() { return MyPromise.resolve(); }
    __native_PrepareFunctionForOptimization(foo);
    assertFulfilledWith(undefined, foo());
    assertFulfilledWith(undefined, foo());
    __native_OptimizeFunctionOnNextCall(foo);
    assertFulfilledWith(undefined, foo());
  })();

  (function() {
    function foo(x) { return MyPromise.resolve(x); }
    __native_PrepareFunctionForOptimization(foo);
    assertFulfilledWith(3, foo(3));
    assertFulfilledWith(3, foo(3));
    __native_OptimizeFunctionOnNextCall(foo);
    assertFulfilledWith(3, foo(3));
  })();

  (function() {
    function foo(x, y) { return MyPromise.resolve(x, y); }
    __native_PrepareFunctionForOptimization(foo);
    assertFulfilledWith(1, foo(1, 0));
    assertFulfilledWith(2, foo(2, 1));
    __native_OptimizeFunctionOnNextCall(foo);
    assertFulfilledWith(3, foo(3, 2));
  })();

  (function() {
    function foo(x) { return MyPromise.resolve({x}); }
    __native_PrepareFunctionForOptimization(foo);
    assertFulfilledWith({x:1}, foo(1));
    assertFulfilledWith({x:2}, foo(2));
    __native_OptimizeFunctionOnNextCall(foo);
    assertFulfilledWith({x:3}, foo(3));
  })();

  (function() {
    function foo(x) { return MyPromise.resolve(Promise.resolve(x)); }
    __native_PrepareFunctionForOptimization(foo);
    assertFulfilledWith(null, foo(null));
    assertFulfilledWith('a', foo('a'));
    __native_OptimizeFunctionOnNextCall(foo);
    assertFulfilledWith(42, foo(42));
  })();

  (function() {
    const thenable = new class Thenable {
      then(fulfill, reject) {
        fulfill(1);
      }
    };
    function foo() { return MyPromise.resolve(thenable); }
    __native_PrepareFunctionForOptimization(foo);
    assertFulfilledWith(1, foo());
    assertFulfilledWith(1, foo());
    __native_OptimizeFunctionOnNextCall(foo);
    assertFulfilledWith(1, foo());
  })();
})();
