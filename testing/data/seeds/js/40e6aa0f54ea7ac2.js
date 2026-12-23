function getEntries(m) {
  return m.entries();
}

function getKeys(m) {
  return m.keys();
}

function getValues(m) {
  return m.values();
}

const map = new Map([[1, 10], [2, 20]]);

__native_PrepareFunctionForOptimization(getEntries);
let it1 = getEntries(map);
assertEquals([1, 10], it1.next().value);
__native_OptimizeMaglevOnNextCall(getEntries);
let it2 = getEntries(map);
assertEquals([1, 10], it2.next().value);
assertEquals([2, 20], it2.next().value);
assertTrue(it2.next().done);

__native_PrepareFunctionForOptimization(getKeys);
let kit1 = getKeys(map);
assertEquals(1, kit1.next().value);
__native_OptimizeMaglevOnNextCall(getKeys);
let kit2 = getKeys(map);
assertEquals(1, kit2.next().value);
assertEquals(2, kit2.next().value);
assertTrue(kit2.next().done);

__native_PrepareFunctionForOptimization(getValues);
let vit1 = getValues(map);
assertEquals(10, vit1.next().value);
__native_OptimizeMaglevOnNextCall(getValues);
let vit2 = getValues(map);
assertEquals(10, vit2.next().value);
assertEquals(20, vit2.next().value);
assertTrue(vit2.next().done);
