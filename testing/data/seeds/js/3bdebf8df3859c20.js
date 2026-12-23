(function TestBase64PrototypeToHexWithFillMaximumInInputs() {
  for (let i = 0; i < 100; ++i) {
    assertEquals(new Uint8Array(i).fill(255).toHex(), 'ff'.repeat(i));
  }
})();
