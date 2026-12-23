function TestOverflowMap() {
  const map = new Map();

  for (let i = 0; i < 0xFFFFFFFF; i++) {
    map.set(i, i);
  }
}

assertThrows(TestOverflowMap, RangeError, /Map maximum size exceeded/);
