const re = / +/;

// This tests a new path into allocating fast C calls, via stub frames. A GC
// here scans the calling builtin's frame while its sp is unknown.
__native_SetAllocationTimeout(1, 1);
const parts = "the quick  brown   fox".split(re);
__native_SetAllocationTimeout(-1, -1);

assertEquals(["the", "quick", "brown", "fox"], parts);

// Hits the cache, reading the root as the lazy allocation left it rather than
// as it was deserialized.
assertEquals(["the", "quick", "brown", "fox"],
             "the quick  brown   fox".split(re));
