(function TestSetIteratorNotExhaustedOnError() {
  let s = new Set([1, "a", 3]);
  let it = s[Symbol.iterator]();

  assertThrows(() => Math.sumPrecise(it), TypeError);

  assertEquals({value: 3, done: false}, it.next());
  assertEquals({value: undefined, done: true}, it.next());
})();

(function TestSetIteratorNotExhaustedOnErrorAndSetChanges() {
  let s = new Set([1, "a", 3]);
  let it = s[Symbol.iterator]();

  assertThrows(() => Math.sumPrecise(it), TypeError);

  s.add(4);
  assertEquals(7, Math.sumPrecise(it));
  assertEquals({value: undefined, done: true}, it.next());
})();
