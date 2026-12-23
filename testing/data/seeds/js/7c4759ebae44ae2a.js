function TestDictionaryElementsOverflow() {
  // Force dictionary elements mode via a non-configurable property.
  let obj = {};
  Object.defineProperty(obj, 0, {value: 0, configurable: false});
  assertTrue(__native_HasDictionaryElements(obj));

  for (let i = 1; ; i++) {
    obj[i] = i;
  }
}

assertThrows(TestDictionaryElementsOverflow, RangeError,
             /Invalid array length/);
