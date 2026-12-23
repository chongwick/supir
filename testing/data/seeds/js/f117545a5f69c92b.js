__native_SetAllocationTimeout(20, 0, false);
// Allocate and eventually trigger optimization.
for (let i = 0; i < 10000; ++i) {
  function f() { return i; }
}
// This should not crash!
__native_SimulateNewspaceFull();
