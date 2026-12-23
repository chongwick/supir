const receiver = {prefix_for_key_check_long_enough: 0x1234};

function testMapHas(obj, map, suffix) {
  const key = 'prefix_for_key_check_long_enough' + suffix;
  const has = map.has(key);
  return [obj[key], has];
}

function testMapGet(obj, map, suffix) {
  const key = 'prefix_for_key_check_long_enough' + suffix;
  const val = map.get(key);
  return [obj[key], val];
}

function testSetHas(obj, set, suffix) {
  const key = 'prefix_for_key_check_long_enough' + suffix;
  const has = set.has(key);
  return [obj[key], has];
}

// Map.prototype.has
{
  const map = new Map([['prefix_for_key_check_long_enough_hit', 42]]);
  __native_PrepareFunctionForOptimization(testMapHas);
  assertEquals([0x1234, false], testMapHas(receiver, map, ''));
  assertEquals([0x1234, false], testMapHas(receiver, map, ''));
  __native_OptimizeFunctionOnNextCall(testMapHas);
  assertEquals([undefined, false], testMapHas(receiver, map, '_miss'));
  assertEquals([undefined, true], testMapHas(receiver, map, '_hit'));
}

// Map.prototype.get
{
  const map = new Map([['prefix_for_key_check_long_enough_hit', 42]]);
  __native_PrepareFunctionForOptimization(testMapGet);
  assertEquals([0x1234, undefined], testMapGet(receiver, map, ''));
  assertEquals([0x1234, undefined], testMapGet(receiver, map, ''));
  __native_OptimizeFunctionOnNextCall(testMapGet);
  assertEquals([undefined, undefined], testMapGet(receiver, map, '_miss'));
  assertEquals([undefined, 42], testMapGet(receiver, map, '_hit'));
}

// Set.prototype.has
{
  const set = new Set(['prefix_for_key_check_long_enough_hit']);
  __native_PrepareFunctionForOptimization(testSetHas);
  assertEquals([0x1234, false], testSetHas(receiver, set, ''));
  assertEquals([0x1234, false], testSetHas(receiver, set, ''));
  __native_OptimizeFunctionOnNextCall(testSetHas);
  assertEquals([undefined, false], testSetHas(receiver, set, '_miss'));
  assertEquals([undefined, true], testSetHas(receiver, set, '_hit'));
}
