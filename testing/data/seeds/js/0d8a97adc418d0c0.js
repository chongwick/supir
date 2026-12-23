let success = false;
function f() {
  success = (f.caller === null);
}
Promise.resolve().then(f);
__native_PerformMicrotaskCheckpoint();
assertTrue(success);
