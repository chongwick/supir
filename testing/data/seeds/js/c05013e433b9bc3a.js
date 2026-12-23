let ar0 = Array(0xabcdef).fill(7);

(function TestFastArrayConcat() {
  let ar = [153];
  assertFalse(__native_HasDictionaryElements(ar));

  let args = Array(12).fill(ar0);
  assertThrows(() => ar.concat(...args), RangeError, /Invalid array length/);
})();

(function TestSlowArrayConcat() {
  let ar = [];
  Object.defineProperty(ar, 0, {value:42, configurable: true});
  assertTrue(__native_HasDictionaryElements(ar));

  let args = Array(12).fill(ar0);
  assertThrows(() => ar.concat(...args), RangeError, /Invalid array length/);
})();
