var a = "a".repeat(__native_StringMaxLength());

(function() {
  function foo(a, b) {
    try {
      return a + "0123456789012";
    } catch (e) {
      return e;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  foo("a");
  foo("a");
  __native_OptimizeFunctionOnNextCall(foo);
  foo("a");
  assertInstanceof(foo(a), RangeError);
})();

(function() {
  function foo(a, b) {
    try {
      return "0123456789012" + a;
    } catch (e) {
      return e;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  foo("a");
  foo("a");
  __native_OptimizeFunctionOnNextCall(foo);
  foo("a");
  assertInstanceof(foo(a), RangeError);
})();

(function() {
  function foo(a, b) {
    try {
      return "0123456789012".concat(a);
    } catch (e) {
      return e;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  foo("a");
  foo("a");
  __native_OptimizeFunctionOnNextCall(foo);
  foo("a");
  assertInstanceof(foo(a), RangeError);
})();

var obj = {
  toString: function() {
    throw new Error('toString has thrown');
  }
};

(function() {
  function foo(a, b) {
    try {
      return "0123456789012" + obj;
    } catch (e) {
      return e;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  foo("a");
  foo("a");
  __native_OptimizeFunctionOnNextCall(foo);
  foo("a");
  assertInstanceof(foo(a), Error);
})();

(function() {
  function foo(a, b) {
    try {
      return a + 123;
    } catch (e) {
      return e;
    }
  }

  __native_PrepareFunctionForOptimization(foo);
  foo("a");
  foo("a");
  __native_OptimizeFunctionOnNextCall(foo);
  foo("a");
  assertInstanceof(foo(a), RangeError);
})();
