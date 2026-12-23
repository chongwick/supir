function TestOverflowSet() {
  const set = new Set();

  for (let i = 0; i < 0xFFFFFFFF; i++) {
    set.add(i);
  }
}

assertThrows(TestOverflowSet, RangeError, /Set maximum size exceeded/);
