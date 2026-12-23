(async function () {

  let cleanup_called = false;
  function cleanup(holdings) {
    cleanup_called = true;
  };

  let task_1_gc = (async function () {
    let fg = new FinalizationRegistry(cleanup);

    (function () {
      let x = {};
      fg.register(x, "holdings");
      x = null;
    })();

    // Schedule fg for cleanup.
    await gc({ type: 'minor', execution: 'async' });
    assertFalse(cleanup_called);

    fg = null;
  })();

  // Schedule a task to collect fg, which should result in cleanup not called.
  let task_2_gc = (async function () {
    await gc({ type: 'minor', execution: 'async' });
    assertFalse(cleanup_called);
  })();

  // Wait for the two GC tasks to be executed.
  await task_1_gc;
  await task_2_gc;

  // Check that the cleanup will not be called.
  setTimeout(function () { assertFalse(cleanup_called); }, 0);

})();
