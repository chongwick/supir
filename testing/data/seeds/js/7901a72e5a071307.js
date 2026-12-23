(async function () {

  let fg1 = new FinalizationRegistry(_ => {});
  gc();
  assertFalse(__native_InYoungGeneration(fg1));

  (function () {
    fg1.register({}, "holdings1");
  })();
  // Schedule fg1 for cleanup.
  gc({ type: 'minor' });
  // Dirty finalization registry now contain one old finalization registrty.

  let fg2 = new FinalizationRegistry(_ => {});
  assertTrue(__native_InYoungGeneration(fg2));

  (function () {
    fg2.register({}, "holdings2");
  })();

  // Schedule fg2 for cleanup.
  gc({ type: 'minor' });
  // Dirty finalization registry now contains two finalziation registries, with a old-to-new reference.
  // Make sure GC doesn't crash when updating the dirty finalization registry list.
  gc({ type: 'minor' });
})();
