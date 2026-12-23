const Classes = [
  Uint8Array,
  Int8Array,
  Uint16Array,
  Int16Array,
  Uint32Array,
  Int32Array,
  Uint8ClampedArray,
  Float32Array,
  Float64Array
];
const TypedArrayPrototype_toStringTag =
    Object.getOwnPropertyDescriptor(
        Object.getPrototypeOf(Uint8Array.prototype),
        Symbol.toStringTag).get;

(function() {
  function foo(o) {
    return TypedArrayPrototype_toStringTag.call(o);
  }
  __native_PrepareFunctionForOptimization(foo);
  assertEquals(undefined, foo(1));
  assertEquals(undefined, foo({}));
  assertEquals(undefined, foo([]));
  Classes.forEach(C => assertEquals(C.name, foo(new C(1))));
  __native_OptimizeFunctionOnNextCall(foo);
  assertEquals(undefined, foo(1));
  assertEquals(undefined, foo({}));
  assertEquals(undefined, foo([]));
  Classes.forEach(C => assertEquals(C.name, foo(new C(1))));
})();

(function() {
  const ReflectApply = Reflect.apply;
  const uncurryThis = func => (thisArg, ...args) =>
      ReflectApply(func, thisArg, args);
  const TypedArrayProto_toStringTag =
      uncurryThis(TypedArrayPrototype_toStringTag);

  function isTypedArray(value) {
    return TypedArrayProto_toStringTag(value) !== undefined;
  }

  __native_PrepareFunctionForOptimization(isTypedArray);
  assertFalse(isTypedArray(1));
  assertFalse(isTypedArray({}));
  assertFalse(isTypedArray([]));
  assertFalse(isTypedArray('Lorem ipsum'));
  Classes.forEach(C => assertTrue(isTypedArray(new C(1))));
  __native_OptimizeFunctionOnNextCall(isTypedArray);
  assertFalse(isTypedArray(1));
  assertFalse(isTypedArray({}));
  assertFalse(isTypedArray([]));
  assertFalse(isTypedArray('Lorem ipsum'));
  Classes.forEach(C => assertTrue(isTypedArray(new C(1))));
})();

(function() {
  const ReflectApply = Reflect.apply;
  const uncurryThis = func => (thisArg, ...args) =>
      ReflectApply(func, thisArg, args);
  const TypedArrayProto_toStringTag =
      uncurryThis(TypedArrayPrototype_toStringTag);

  function isUint8Array(value) {
    return TypedArrayProto_toStringTag(value) === 'Uint8Array';
  }

  __native_PrepareFunctionForOptimization(isUint8Array);
  assertFalse(isUint8Array(1));
  assertFalse(isUint8Array({}));
  assertFalse(isUint8Array([]));
  assertFalse(isUint8Array('Lorem ipsum'));
  Classes.forEach(C => assertEquals(C === Uint8Array, isUint8Array(new C(1))));
  __native_OptimizeFunctionOnNextCall(isUint8Array);
  assertFalse(isUint8Array(1));
  assertFalse(isUint8Array({}));
  assertFalse(isUint8Array([]));
  assertFalse(isUint8Array('Lorem ipsum'));
  Classes.forEach(C => assertEquals(C === Uint8Array, isUint8Array(new C(1))));
})();
