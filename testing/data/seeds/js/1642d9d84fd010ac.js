(function () {
  let __v_0 = new Set([1, 3]);
  let __v_1 = __v_0.values();
  __v_0.delete(3);
  __v_1.return = function () {
    Math.sumPrecise(__v_1);
  };
  __v_0.add();
  assertThrows(() => Math.sumPrecise(__v_1), TypeError);
})();
