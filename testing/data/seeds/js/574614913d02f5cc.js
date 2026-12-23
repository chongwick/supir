(function NonConstHasInstance() {
  var C = {
    [Symbol.hasInstance] : () => true
  };

  function f() {
    return {} instanceof C;
  }

  __native_PrepareFunctionForOptimization(f);
  assertTrue(f());
  assertTrue(f());
  __native_OptimizeFunctionOnNextCall(f);
  assertTrue(f());
  C[Symbol.hasInstance] = () => false;
  assertFalse(f());
})();

(function NumberHasInstance() {
  var C = {
    [Symbol.hasInstance] : 0.1
  };

  function f(b, C) {
    if (b) return {} instanceof C;
    return false;
  }

  function g(b) {
    return f(b, C);
  }

  __native_PrepareFunctionForOptimization(g);
  assertFalse(f(true, Number));
  assertFalse(f(true, Number));
  assertFalse(g(false));
  assertFalse(g(false));
  __native_OptimizeFunctionOnNextCall(g);
  assertThrows(() => g(true));
})();

(function NonFunctionHasInstance() {
  var C = {
    [Symbol.hasInstance] : {}
  };

  function f(b, C) {
    if (b) return {} instanceof C;
    return false;
  }

  function g(b) {
    return f(b, C);
  }

  __native_PrepareFunctionForOptimization(g);
  assertFalse(f(true, Number));
  assertFalse(f(true, Number));
  assertFalse(g(false));
  assertFalse(g(false));
  __native_OptimizeFunctionOnNextCall(g);
  assertThrows(() => g(true));
})();

(function NonConstHasInstanceProto() {
  var B = {
    [Symbol.hasInstance]() { return true; }
  };

  var C = { __proto__ : B };

  function f() {
    return {} instanceof C;
  }

  __native_PrepareFunctionForOptimization(f);
  assertTrue(f());
  assertTrue(f());
  __native_OptimizeFunctionOnNextCall(f);
  assertTrue(f());
  B[Symbol.hasInstance] = () => { return false; };
  assertFalse(f());
})();

(function HasInstanceOverwriteOnProto() {
  var A = {
    [Symbol.hasInstance] : () => false
  }

  var B = { __proto__ : A };

  var C = { __proto__ : B };

  function f() {
    return {} instanceof C;
  }

  __native_PrepareFunctionForOptimization(f);
  assertFalse(f());
  assertFalse(f());
  __native_OptimizeFunctionOnNextCall(f);
  assertFalse(f());
  B[Symbol.hasInstance] = () => { return true; };
  assertTrue(f());
})();
