let arr = [, , , , , , , , true];

// Make sure that the EnsureWritableElements in array.fill triggers a GC.
__native_SetAllocationTimeout(1, 0, false);
__native_SimulateNewspaceFull();

// This should succeed without an intermediate heap verification observing
// an array in an invalid state (Smi elements with non-Smi values coped
// from the COW array).
arr.fill(0);
