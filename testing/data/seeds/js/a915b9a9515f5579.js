(function TestReflectGetPrototypeOfOnPrimitive() {
  function f() {
    return Reflect.getPrototypeOf('');
  };
  __native_PrepareFunctionForOptimization(f);
  assertThrows(f, TypeError);
  assertThrows(f, TypeError);
  __native_OptimizeFunctionOnNextCall(f);
  assertThrows(f, TypeError);
})();

(function TestObjectGetPrototypeOfOnPrimitive() {
  function f() {
    return Object.getPrototypeOf('');
  };
  __native_PrepareFunctionForOptimization(f);
  assertSame(String.prototype, f());
  assertSame(String.prototype, f());
  __native_OptimizeFunctionOnNextCall(f);
  assertSame(String.prototype, f());
})();

(function TestDunderProtoOnPrimitive() {
  function f() {
    return ''.__proto__;
  };
  __native_PrepareFunctionForOptimization(f);
  assertSame(String.prototype, f());
  assertSame(String.prototype, f());
  __native_OptimizeFunctionOnNextCall(f);
  assertSame(String.prototype, f());
})();
