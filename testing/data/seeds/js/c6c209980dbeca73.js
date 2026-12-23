function target() {
  const arr = [1, 2, 3];
  const sandboxMemory = new DataView(new Sandbox.MemoryView(0, 0x100000000));
  const arrAddress = Sandbox.getAddressOf(arr);
  const kJSArrayElementsOffset = Sandbox.getFieldOffset(
      Sandbox.getInstanceTypeIdFor('JS_ARRAY_TYPE'), 'elements');
  const kFixedArrayLengthOffset = Sandbox.getFieldOffset(
      Sandbox.getInstanceTypeIdFor('FIXED_ARRAY_TYPE'), 'length');
  const elementsAddress =
      sandboxMemory.getUint32(arrAddress + kJSArrayElementsOffset, true) - 1;
  const kSmiMinusOne = (-1 << 1) >>> 0;
  sandboxMemory.setUint32(
      elementsAddress + kFixedArrayLengthOffset, kSmiMinusOne, true);
}

target();
