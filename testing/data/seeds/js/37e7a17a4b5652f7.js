(function TestBigPacked() {
  let a = [];
  for (let i = 0; i < 50000; i++) a.push(i);
  let r = a.toReversed();
  for (let i = 0; i < 50000; i++) {
    assertEquals(r[i], a.at(-(i+1)));
  }
})();
