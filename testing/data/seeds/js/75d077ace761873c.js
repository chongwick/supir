function TestDictionaryDataPropertiesOverflow() {
  let obj = {};
  __native_OptimizeObjectForAddingMultipleProperties(obj, 0);
  assertFalse(__native_HasFastProperties(obj));

  for (let i = 0; ; i++) {
    obj['p' + i] = i;
  }
}

assertThrows(TestDictionaryDataPropertiesOverflow, RangeError,
             /Too many properties/);
