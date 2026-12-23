function readLastCodePoint(s) {
  return s.codePointAt(s.length - 1);
}

function readCodePointAt(s, i) {
  return s.codePointAt(i);
}

// Sliced SeqTwoByteString ending in a lead surrogate followed by an excluded
// trail surrogate in the parent string.
(function TestSlicedSeqTwoByteStringBoundary() {
  const prefix = 'Q'.repeat(40) + '\uD800';
  const a = (prefix + '\uDC00' + 'A'.repeat(40)).slice(25, 41);
  const b = (prefix + '\uDFFF' + 'A'.repeat(40)).slice(25, 41);
  assertEquals(a, b);

  __native_PrepareFunctionForOptimization(readLastCodePoint);
  assertEquals(0xD800, readLastCodePoint(a));
  assertEquals(0xD800, readLastCodePoint(b));
  __native_OptimizeMaglevOnNextCall(readLastCodePoint);
  assertEquals(0xD800, readLastCodePoint(a));
  assertEquals(0xD800, readLastCodePoint(b));
})();

// Valid surrogate pair strictly inside a SlicedString must still combine.
(function TestSlicedSeqTwoByteStringValidPair() {
  const s = ('Q'.repeat(40) + '\uD800\uDC00' + 'A'.repeat(40)).slice(25, 42);

  __native_PrepareFunctionForOptimization(readCodePointAt);
  assertEquals(0x10000, readCodePointAt(s, 15));
  assertEquals(0xDC00, readCodePointAt(s, 16));
  __native_OptimizeMaglevOnNextCall(readCodePointAt);
  assertEquals(0x10000, readCodePointAt(s, 15));
  assertEquals(0xDC00, readCodePointAt(s, 16));
})();

// Sliced ExternalTwoByteString ending in a lead surrogate (deferred runtime
// path). Externalize before slicing so the SlicedString parent is actually an
// ExternalTwoByteString rather than a flattened SeqTwoByteString copy.
(function TestSlicedExternalTwoByteStringBoundary() {
  const parentA = createExternalizableTwoByteString(
      __native_FlattenString('Q'.repeat(40) + '\uD800\uDC00' + 'A'.repeat(40)));
  const parentB = createExternalizableTwoByteString(
      __native_FlattenString('Q'.repeat(40) + '\uD800\uDFFF' + 'A'.repeat(40)));
  const parentPair = createExternalizableTwoByteString(
      __native_FlattenString('Q'.repeat(40) + '\uD800\uDC01' + 'A'.repeat(40)));
  externalizeString(parentA);
  externalizeString(parentB);
  externalizeString(parentPair);
  const a = parentA.slice(25, 41);
  const b = parentB.slice(25, 41);
  const pair = parentPair.slice(25, 42);

  function readExternal(s, i) {
    return s.codePointAt(i);
  }

  __native_PrepareFunctionForOptimization(readExternal);
  assertEquals(0xD800, readExternal(a, a.length - 1));
  assertEquals(0xD800, readExternal(b, b.length - 1));
  assertEquals(0x10001, readExternal(pair, 15));
  __native_OptimizeMaglevOnNextCall(readExternal);
  assertEquals(0xD800, readExternal(a, a.length - 1));
  assertEquals(0xD800, readExternal(b, b.length - 1));
  assertEquals(0x10001, readExternal(pair, 15));
})();

// One-byte SlicedString skips the boundary runtime bailout and unwraps inline.
(function TestSlicedOneByteStringBoundary() {
  const s = ('Q'.repeat(40) + 'Z' + 'A'.repeat(40)).slice(25, 41);

  function readLastOneByte(str) {
    return str.codePointAt(str.length - 1);
  }

  __native_PrepareFunctionForOptimization(readLastOneByte);
  assertEquals(0x5A, readLastOneByte(s));
  __native_OptimizeMaglevOnNextCall(readLastOneByte);
  assertEquals(0x5A, readLastOneByte(s));
})();
