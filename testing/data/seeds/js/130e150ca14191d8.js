(async function() {
  let callback_called = false;
  let fr = new FinalizationRegistry(holdings => {
    callback_called = true;
  });

  (function() {
    let target = {};
    fr.register(target, "holdings");
    target = null;
  })();

  // `fr` is marked dirty and scheduled for cleanup.
  assertTrue(__native_InYoungGeneration(fr));
  await gc({ type: 'minor', execution: 'async' });
  assertFalse(callback_called);

  // `fr` is moved. Unless the dirty finalization registry list is updated, the
  // cleanup task will crash.
  assertTrue(__native_InYoungGeneration(fr));
  gc({ type: 'minor' });

  assertFalse(callback_called);
  // Give the cleanup task a chance to run.
  await new Promise(resolve=>setTimeout(resolve, 0));
  assertTrue(callback_called);
})();
