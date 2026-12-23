const buffer = new ArrayBuffer(10);
const immBuf = buffer.transferToImmutable();
const immTA = new Uint8Array(immBuf);

assertThrows(() => {
  immTA.set([1], -1);
}, TypeError);
