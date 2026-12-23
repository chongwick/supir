(function testMegamorphicWithNonSimpleTransitionHandler() {
  function spread(o) { return { ...o }; }

  // Set up transition tree
  let obj = { ...{}, a: 0, b: 1, boom: 2};

  // make CloneObjectIC MEGAMORPHIC
  spread(new Proxy({}, {}));

  // Ensure we don't crash, and create the correct object
  assertEquals({ a: 0, b: 1, c: 2 }, spread({ a: 0, b: 1, c: 2 }));
})();
