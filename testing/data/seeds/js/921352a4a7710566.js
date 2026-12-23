const ab = new ArrayBuffer();
new Uint8Array(ab);
const byteLength = {
  valueOf() {
    gc();
    ab.transfer();
  }
};
try {
  new DataView(ab, 0, byteLength);
} catch (e) {}
