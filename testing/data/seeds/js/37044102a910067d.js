if (__native_Is64Bit()) {
  let mem =
      new WebAssembly.Memory({initial: 1n, maximum: 100_000n, address: 'i64'});

  let buf = mem.toResizableBuffer();
  assertEquals(0x1_0000, buf.byteLength);
  buf.resize(0x1_0001_0000);
  assertEquals(0x1_0001_0000, buf.byteLength);
  assertEquals(0x1_0001_0000, mem.buffer.byteLength);
}
