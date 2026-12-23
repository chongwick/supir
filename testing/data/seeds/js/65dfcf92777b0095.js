(async function () {

  let cleanup_called = false;
  function cleanup(holdings) {
    cleanup_called = true;
  };

  let cleanup_called_2 = false;
  function cleanup2(holdings) {
    cleanup_called_2 = true;
  };

  let fg = new FinalizationRegistry(cleanup);

  let task_1_gc = (async function () {
    let fg2 = new FinalizationRegistry(cleanup2);

    (function () {
      fg.register({}, "holdings1");
      fg2.register({}, "holdings2");
    })();

    // Schedule fg and fg2 for cleanup.
    await gc({ type: 'minor', execution: 'async' });
    assertFalse(cleanup_called);
    assertFalse(cleanup_called_2);

    fg2 = null;
   })();

  // Schedule a task to collect fg2, but fg is still alive.
  let task_2_gc = (async function () {
    await gc({ type: 'minor', execution: 'async' });
    assertFalse(cleanup_called);
    assertFalse(cleanup_called_2);
  })();

  // Wait for the two GC tasks to be executed.
  await task_1_gc;
  await task_2_gc;

  // Check that only the cleanup for fg will be called.
  setTimeout(function() {
    assertTrue(cleanup_called);
    assertFalse(cleanup_called_2);
  }, 0);

})();
