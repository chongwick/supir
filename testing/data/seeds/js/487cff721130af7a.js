function TestTransferSucceeds() {
  const ab = new ArrayBuffer(100);
  __native_ArrayBufferSetDetachKey(ab, undefined);
  ab.transfer();
  assertEquals(0, ab.byteLength);  // Detached.
}

function TestTransferFails() {
  const ab = new ArrayBuffer(100);
  __native_ArrayBufferSetDetachKey(ab, Symbol());
  assertThrows(() => { ab.transfer(); }, TypeError);
  assertEquals(100, ab.byteLength);  // Not detached.
}

TestTransferSucceeds();
TestTransferFails();
