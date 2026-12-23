const realm = Realm.createAllowCrossRealmAccess();

{
  const otherValues = Realm.eval(realm, 'Array.prototype.values');
  const otherIteratorPrototype = Realm.eval(
    realm,
    'Object.getPrototypeOf(Array.prototype.values.call([]))'
  );

  function testArrayValues(fn, receiver) {
    return fn.call(receiver);
  }

  __native_PrepareFunctionForOptimization(testArrayValues);
  testArrayValues(otherValues, [1]);
  testArrayValues(otherValues, [2]);
  __native_OptimizeMaglevOnNextCall(testArrayValues);
  const it = testArrayValues(otherValues, [3]);
  assertEquals(Object.getPrototypeOf(it), otherIteratorPrototype);

  function testArrayValuesDirect() {
    return otherValues.call([1]);
  }

  __native_PrepareFunctionForOptimization(testArrayValuesDirect);
  testArrayValuesDirect();
  testArrayValuesDirect();
  __native_OptimizeMaglevOnNextCall(testArrayValuesDirect);
  const itDirect = testArrayValuesDirect();
  assertEquals(Object.getPrototypeOf(itDirect), otherIteratorPrototype);
}

{
  const otherStringIterator = Realm.eval(
    realm,
    'String.prototype[Symbol.iterator]'
  );
  const otherStringIteratorPrototype = Realm.eval(
    realm,
    'Object.getPrototypeOf(String.prototype[Symbol.iterator].call(""))'
  );

  function testStringIterator(fn, receiver) {
    return fn.call(receiver);
  }

  __native_PrepareFunctionForOptimization(testStringIterator);
  testStringIterator(otherStringIterator, 'a');
  testStringIterator(otherStringIterator, 'b');
  __native_OptimizeMaglevOnNextCall(testStringIterator);
  const it = testStringIterator(otherStringIterator, 'c');
  assertEquals(Object.getPrototypeOf(it), otherStringIteratorPrototype);

  function testStringIteratorDirect() {
    return otherStringIterator.call('abc');
  }

  __native_PrepareFunctionForOptimization(testStringIteratorDirect);
  testStringIteratorDirect();
  testStringIteratorDirect();
  __native_OptimizeMaglevOnNextCall(testStringIteratorDirect);
  const itDirect = testStringIteratorDirect();
  assertEquals(Object.getPrototypeOf(itDirect), otherStringIteratorPrototype);
}

{
  const otherMapEntries = Realm.eval(realm, 'Map.prototype.entries');
  const otherMapIteratorPrototype = Realm.eval(
    realm,
    'Object.getPrototypeOf(new Map().entries())'
  );
  const map = Realm.eval(realm, 'new Map([[1, 2]])');

  function testMapEntries(fn, receiver) {
    return fn.call(receiver);
  }

  __native_PrepareFunctionForOptimization(testMapEntries);
  testMapEntries(otherMapEntries, map);
  testMapEntries(otherMapEntries, map);
  __native_OptimizeMaglevOnNextCall(testMapEntries);
  const it = testMapEntries(otherMapEntries, map);
  assertEquals(Object.getPrototypeOf(it), otherMapIteratorPrototype);

  function testMapEntriesDirect() {
    return otherMapEntries.call(map);
  }

  __native_PrepareFunctionForOptimization(testMapEntriesDirect);
  testMapEntriesDirect();
  testMapEntriesDirect();
  __native_OptimizeMaglevOnNextCall(testMapEntriesDirect);
  const itDirect = testMapEntriesDirect();
  assertEquals(Object.getPrototypeOf(itDirect), otherMapIteratorPrototype);
}
