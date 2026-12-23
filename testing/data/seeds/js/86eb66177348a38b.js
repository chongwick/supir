const ab1 = new ArrayBuffer(64, { maxByteLength: 128 });
ab1.resize(32);

const ab = new ArrayBuffer(64);
new Uint8Array(ab);

const byteLength = { valueOf() { ab.transfer(); return 3; } };
try {
  new DataView(ab, 0, byteLength);
} catch (e) {}
gc();
