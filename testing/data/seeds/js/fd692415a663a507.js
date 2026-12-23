function TestError() {}

const a = new Array(2**16 - 1);

// Force early exit to avoid an unreasonably long test.
a[0] = {
  toString() { throw new TestError(); }
};

// Verify join throws test error and does not fail due to asserts (Negative
// length fixed array allocation).
assertThrows(() => a.join(), TestError);
