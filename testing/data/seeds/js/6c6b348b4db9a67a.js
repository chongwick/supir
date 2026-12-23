function f(a, i, v) { a[i] = v; }
f("make it generic", 0, 0);

(function TestIsConcatSpreadableProtector() {
  var o = {length: 1, '0': 99};
  __native_OptimizeObjectForAddingMultipleProperties(o, 0);
  f(o, Symbol.isConcatSpreadable, true);
  assertEquals([99], [].concat(o));
})();

(function TestSpeciesProtector() {
  function MyArray() {}
  assertTrue(__native_ArraySpeciesProtector());
  f(Array.prototype, "constructor", MyArray);
  assertFalse(__native_ArraySpeciesProtector());
})();
