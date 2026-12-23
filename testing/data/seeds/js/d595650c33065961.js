(function () {
  let helper;

  const iter = {
    next() {
      return { value: 1, done: false };
    },
    return() {
      assertThrows(() => helper.next(), TypeError);
      return { done: true };
    }
  };

  helper = Iterator.from(iter).take(1);
  assertEquals(1, helper.next().value);
  assertEquals(true, helper.next().done);
})();
