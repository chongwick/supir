function test() {
  try {
    const input = test.toLocaleString();
    Uint8Array.fromBase64(input);
  } catch (e) {
  }
}
new Int8Array(268435439);
test();
