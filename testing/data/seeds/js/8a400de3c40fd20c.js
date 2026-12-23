function store(a, i, v) {
  a[i] = v;
  return a;
}
function writable() {
  const a = [];
  a.push(1, 2, 3);
  return a;
}
__native_PrepareFunctionForOptimization(store);
assertEquals([1, 7, 3], store(writable(), 1, 7));
assertEquals([1, 2, 8], store(writable(), 2, 8));
__native_OptimizeMaglevOnNextCall(store);
assertEquals([9, 2, 3], store(writable(), 0, 9));
assertMaglevved(store);
// The literal's elements are copy-on-write.
assertEquals([1, 2, 10], store([1, 2, 3], 2, 10));
assertUnoptimized(store);

// A dictionary-mode load of "length" compares the entry's key against the
// read-only string.
function length(o) {
  return o.length;
}
function makeDictionary() {
  const o = {};
  for (let i = 0; i < 150; i++) o["p" + i] = i;
  o.length = 42;
  return o;
}
const dict = makeDictionary();
__native_PrepareFunctionForOptimization(length);
assertEquals(42, length(dict));
assertEquals(42, length(dict));
__native_OptimizeMaglevOnNextCall(length);
assertEquals(42, length(dict));
assertMaglevved(length);
dict.length = 43;
assertEquals(43, length(dict));
delete dict.length;
assertEquals(undefined, length(dict));
assertMaglevved(length);
