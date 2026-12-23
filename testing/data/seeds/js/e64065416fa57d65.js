(function TestBigPacked() {
  let a = [];
  for (let i = 0; i < 50000; i++) a.push(i);
  let r = a.toSpliced();
})();
