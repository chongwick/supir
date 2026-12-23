const prefix = 'ABCDEFGHIJKLMNO';
const key = __native_ConstructInternalizedString(prefix + 'P');

function inspect(s, expected) {
  return [s === expected, s.length, s.charCodeAt(15)];
}
__native_PrepareFunctionForOptimization(inspect);
inspect(key, prefix);
__native_OptimizeFunctionOnNextCall(inspect);
inspect(key, prefix);

function testMapGet(map, suffix) {
  const s = prefix + ('P' + suffix);
  const found = map.get(s);
  return [found, ...inspect(s, prefix)];
}

function testSetHas(set, suffix) {
  const s = prefix + ('P' + suffix);
  const found = set.has(s);
  return [found, ...inspect(s, prefix)];
}

// Map.prototype.get
{
  const map = new Map([[key, 42]]);
  __native_PrepareFunctionForOptimization(testMapGet);
  assertEquals([42, false, 16, 80], testMapGet(map, ''));
  assertEquals([42, false, 16, 80], testMapGet(map, ''));
  __native_OptimizeFunctionOnNextCall(testMapGet);
  assertEquals([42, false, 16, 80], testMapGet(map, ''));
}

// Set.prototype.has
{
  const set = new Set([key]);
  __native_PrepareFunctionForOptimization(testSetHas);
  assertEquals([true, false, 16, 80], testSetHas(set, ''));
  assertEquals([true, false, 16, 80], testSetHas(set, ''));
  __native_OptimizeFunctionOnNextCall(testSetHas);
  assertEquals([true, false, 16, 80], testSetHas(set, ''));
}
