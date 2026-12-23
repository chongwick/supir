(function () {
  let set = new Set([1, 3]);
  let it = set.values();
  set.delete(3);
  assertEquals(Math.sumPrecise(it), 1);
  set.add(3);
  assertEquals(Math.sumPrecise(it), -0);
})();
