(async function() {
  let callback_called = false;
  let fr = new FinalizationRegistry(holdings => {
    callback_called = true;
  });

  (function() {
    let target = {};
    let unregister_token = {};
    fr.register(target, "holdings", unregister_token);

    gc({ type: 'minor' });
    assertFalse(callback_called);

    // Make target and unregister_token unreachable.
    target = null;
    unregister_token = null;
  })();

  setTimeout(() => { assertFalse(callback_called); }, 0);

  await gc({ type: 'minor', execution: 'async' });

  assertFalse(callback_called);
  setTimeout(() => { assertTrue(callback_called); }, 0);
})();
