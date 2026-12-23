function TestDictionaryAccessorPropertiesOverflow() {
  let obj = {};
  __native_OptimizeObjectForAddingMultipleProperties(obj, 0);
  assertFalse(__native_HasFastProperties(obj));

  for (let i = 0; ; i++) {
    Object.defineProperty(obj, 'p' + i, {get() { return i; }});
  }
}

assertThrows(TestDictionaryAccessorPropertiesOverflow, RangeError,
             /Too many properties/);
