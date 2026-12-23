(async function () {

  let weakRef;
  (function () {
    const target = {};
    weakRef = new WeakRef(target);
  })();

  // The WeakRef was created during this turn. The object is not reclaimed
  // now.
  gc({ type: 'minor' });

  assertNotEquals(undefined, weakRef.deref());

  // Trigger minor GC asynchronously.
  await gc({ type: 'minor', execution: 'async' });

  assertEquals(undefined, weakRef.deref());

})();
