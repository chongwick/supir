function get_keys() {
  const buffer = new ArrayBuffer(12, { "maxByteLength": 4096 });
  const u16array = new Uint16Array(buffer, 0, 5);
  buffer.resize()
  let keys = "none";
  try { keys = u16array.keys(); } catch (e) {}
  return keys;
}

(function() {
  // Testing array.prototype.keys
  __native_PrepareFunctionForOptimization(get_keys);
  let interpreted = get_keys();
  assertEquals("none", interpreted);
  __native_OptimizeFunctionOnNextCall(get_keys);
  let optimized = get_keys();
  assertEquals("none", optimized);
})();

function get_keys_tracking() {
  const buffer = new ArrayBuffer(12, { "maxByteLength": 4096 });
  const u16array = new Uint16Array(buffer,  6);
  buffer.resize(0);
  let keys = "none";
  try { keys = u16array.keys(); } catch (e) {}
  return keys;
}

(function() {
 // Testing array.prototype.keys
  __native_PrepareFunctionForOptimization(get_keys_tracking);
  let interpreted = get_keys_tracking();
  assertEquals("none", interpreted);
  __native_OptimizeFunctionOnNextCall(get_keys_tracking);
  let optimized = get_keys_tracking();
  assertEquals("none", optimized);
})();

function get_values() {
  const buffer = new ArrayBuffer(12, { "maxByteLength": 4096 });
  const u16array = new Uint16Array(buffer, 0, 5);
  buffer.resize()
  let keys = "none";
  try { keys = u16array.values(); } catch (e) {}
  return keys;
}

(function() {
  // Testing array.prototype.values
  __native_PrepareFunctionForOptimization(get_values);
  let interpreted = get_values();
  assertEquals("none", interpreted);
  __native_OptimizeFunctionOnNextCall(get_values);
  let optimized = get_values();
  assertEquals("none", optimized);
})();

function get_entries() {
  const buffer = new ArrayBuffer(12, { "maxByteLength": 4096 });
  const u16array = new Uint16Array(buffer, 0, 5);
  buffer.resize()
  let keys = "none";
  try { keys = u16array.entries(); } catch (e) {}
  return keys;
}

(function() {
  // Testing array.prototype.entries
  __native_PrepareFunctionForOptimization(get_entries);
  let interpreted = get_entries();
  assertEquals("none", interpreted);
  __native_OptimizeFunctionOnNextCall(get_entries);
  let optimized = get_entries();
  assertEquals("none", optimized);
})();
