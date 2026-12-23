(function TestNonCallableForEach() {
  function foo() {
    [].forEach(undefined);
  };
  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
})();

(function TestNonCallableForEachCaught() {
  function foo() {
    try {
      [].forEach(undefined);
    } catch (e) {
      return e;
    }
  };
  __native_PrepareFunctionForOptimization(foo);
  assertInstanceof(foo(), TypeError);
  assertInstanceof(foo(), TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertInstanceof(foo(), TypeError);
})();

(function TestNonCallableMap() {
  function foo() {
    [].map(undefined);
  };
  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
})();

(function TestNonCallableMapCaught() {
  function foo() {
    try {
      [].map(undefined);
    } catch (e) {
      return e;
    }
  };
  __native_PrepareFunctionForOptimization(foo);
  assertInstanceof(foo(), TypeError);
  assertInstanceof(foo(), TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertInstanceof(foo(), TypeError);
})();

(function TestNonCallableFilter() {
  function foo() {
    [].filter(undefined);
  };
  __native_PrepareFunctionForOptimization(foo);
  assertThrows(foo, TypeError);
  assertThrows(foo, TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertThrows(foo, TypeError);
})();

(function TestNonCallableFilterCaught() {
  function foo() {
    try {
      [].filter(undefined);
    } catch (e) {
      return e;
    }
  };
  __native_PrepareFunctionForOptimization(foo);
  assertInstanceof(foo(), TypeError);
  assertInstanceof(foo(), TypeError);
  __native_OptimizeFunctionOnNextCall(foo);
  assertInstanceof(foo(), TypeError);
})();
