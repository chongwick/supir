function sort(a) {
  function compare() {
    a.fill(0);
    return 0;
  }
  return a.sort(compare);
}

__native_PrepareFunctionForOptimization(sort);
for (let i = 0; i < 100; ++i) {
  sort([1, 2]);
  sort([{}, {}]);
}
__native_OptimizeMaglevOnNextCall(sort);
sort([1, 2]);

const object = {};
const bad = [object, {}];
sort(bad);

// A Smi-elements array must never hold a HeapObject.
assertFalse(__native_HasSmiElements(bad) && bad[0] === object);

// Mixed-kind feedback is not inlined, but still sorts correctly.
function sortMixed(a) {
  return a.sort((x, y) => x - y);
}
__native_PrepareFunctionForOptimization(sortMixed);
for (let i = 0; i < 100; ++i) {
  sortMixed([2, 1]);
  sortMixed([{}, {}]);
}
__native_OptimizeMaglevOnNextCall(sortMixed);
assertEquals([1, 2, 3], sortMixed([3, 1, 2]));

// Same via a Smi/double mix, whose union kind PACKED_DOUBLE_ELEMENTS is
// rejected by the double bailout rather than the kind-agreement one.
function sortDouble(a) {
  function compare(x, y) {
    a.fill(0);
    return x - y;
  }
  return a.sort(compare);
}
__native_PrepareFunctionForOptimization(sortDouble);
for (let i = 0; i < 100; ++i) {
  sortDouble([2, 1]);
  sortDouble([2.5, 1.5]);
}
__native_OptimizeMaglevOnNextCall(sortDouble);
sortDouble([2, 1]);
// The sort writes its snapshot back, so comparefn's fill is not observable.
assertEquals([1.5, 2.5], sortDouble([2.5, 1.5]));

// Sites whose receiver kinds agree keep the inlined path, including when the
// maps themselves differ.
function withProperty() {
  const a = [{}, {}];
  a.foo = 1;
  return a;
}
function sortSameKind(a) {
  return a.sort((x, y) => 0);
}
// The inlined path embeds the receiver maps weakly, so keep an instance of the
// with-property map alive for the assertOptimized below.
const keepAlive = withProperty();
__native_PrepareFunctionForOptimization(sortSameKind);
for (let i = 0; i < 100; ++i) {
  sortSameKind([{}, {}]);
  sortSameKind(withProperty());
}
__native_OptimizeMaglevOnNextCall(sortSameKind);
sortSameKind([{}, {}]);
assertOptimized(sortSameKind);
for (let i = 0; i < 100; ++i) {
  sortSameKind([{}, {}]);
  sortSameKind(withProperty());
}
assertOptimized(sortSameKind);
