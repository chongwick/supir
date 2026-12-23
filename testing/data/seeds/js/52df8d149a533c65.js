{
  const arr = Object.freeze([1]);
  assertThrows(() => __native_StoreInArrayLiteralIC_Slow(4, arr, 1), TypeError);
}

{
  const arr = [1];
  Object.defineProperty(arr, 'length', { writable: false });
  assertThrows(() => __native_StoreInArrayLiteralIC_Slow(4, arr, 1), TypeError);
}
