const source = `{
  function add(a, b) { return a + b; }
  const memory = new DataView(new Sandbox.MemoryView(0, 0x100000000));
  const kHeapObjectTag = 1;
  const sfi = memory.getUint32(
      Sandbox.getAddressOf(add) +
          Sandbox.getFieldOffset(
              Sandbox.getInstanceTypeIdFor('JS_FUNCTION_TYPE'),
              'shared_function_info'),
      true) - kHeapObjectTag;
  memory.setUint16(
      sfi +
          Sandbox.getFieldOffset(
              Sandbox.getInstanceTypeIdFor('SHARED_FUNCTION_INFO_TYPE'),
              'length'),
      42, true);
  add.length;
}`;
const {cache, untrusted} = __native_GetCodeCache(source);
assertTrue(untrusted instanceof ArrayBuffer);

// %ConsumeCodeCache deserializes the original header and trusted section
// together with any untrusted section, runs the script and returns its
// completion value.
assertEquals(42, __native_ConsumeCodeCache(cache, untrusted));
