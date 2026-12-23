(function TestMemoryBufferNotResizable() {
  const m = new WebAssembly.Memory({
    initial: 128
  });

  assertFalse(m.buffer.resizable);
  // For non-resizable buffers, maxByteLength returns byteLength.
  assertEquals(m.buffer.maxByteLength, m.buffer.byteLength);
})();
