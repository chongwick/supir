function assertDictModeNullProto(o, keys) {
  assertFalse(__native_HasFastProperties(o));
  assertEquals(null, Object.getPrototypeOf(o));
  assertEquals(keys, Object.keys(o));
  __native_HeapObjectVerify(o);
}

(function TestLiterals() {
  assertDictModeNullProto({__proto__: null}, []);
  assertDictModeNullProto({__proto__: null, a: 1, b: 2}, ['a', 'b']);
  assertDictModeNullProto({a: 1, __proto__: null, b: 2}, ['a', 'b']);
  assertDictModeNullProto({__proto__: null, 0: 'x', a: 1}, ['0', 'a']);
  assertDictModeNullProto({__proto__: null, ['a']: 1}, ['a']);
  assertDictModeNullProto({__proto__: null, a: Object}, ['a']);
})();

(function TestNested() {
  const o = {__proto__: null, inner: {__proto__: null, x: 1}};
  assertDictModeNullProto(o, ['inner']);
  assertDictModeNullProto(o.inner, ['x']);
})();

(function TestRepeatedCreation() {
  function create() {
    return {__proto__: null, a: 1, b: 2};
  }
  __native_PrepareFunctionForOptimization(create);
  const o1 = create();
  const o2 = create();
  assertDictModeNullProto(o1, ['a', 'b']);
  assertDictModeNullProto(o2, ['a', 'b']);
  assertNotSame(o1, o2);
  o1.a = 42;
  assertEquals(1, o2.a);
  o2.a = 43;
  assertEquals(42, o1.a);
  assertEquals(1, create().a);
  __native_OptimizeFunctionOnNextCall(create);
  const o3 = create();
  assertDictModeNullProto(o3, ['a', 'b']);
  assertEquals(1, o3.a);
})();
