const kBoundaryValues = [
  0x40000000,   // 2^30 (32-bit Smi, not 31-bit Smi)
  0x7fffffff,   // 2^31 - 1 (max 32-bit Smi)
  -0x80000000,  // -2^31 (min 32-bit Smi)
  -0x40000001,  // -2^30 - 1 (32-bit Smi, not 31-bit Smi)
];

(function testFloat64LoopPhi() {
  function tagFloat64SmiLoop(a, n) {
    let x = 0;
    let sum = 0.5;
    for (let i = 0; i < n; i++) {
      x = a[i];
      sum += x;
    }
    // Use a PACKED_ELEMENTS literal so index 0 requires a tagged input,
    // forcing EnsurePhiTagged(x) -> UnsafeSmiTagFloat64(x).
    return [x, sum, ''];
  }

  __native_PrepareFunctionForOptimization(tagFloat64SmiLoop);
  tagFloat64SmiLoop([1, 2, 3], 3);
  tagFloat64SmiLoop([1, 2, 3], 3);
  __native_OptimizeFunctionOnNextCall(tagFloat64SmiLoop);

  for (const v of kBoundaryValues) {
    const [last, sum] = tagFloat64SmiLoop([0, v], 2);
    assertEquals(v, last);
    assertEquals(v + 0.5, sum);
  }
})();

(function testDirectFloat64AndHoleyFloat64() {
  // Check Smi-ness via String.prototype.startsWith (which calls BuildCheckSmi
  // without caching a CheckedSmiTag* alternative) so returning x reaches
  // GetTaggedValue's UnsafeSmiTagFloat64 / UnsafeSmiTagHoleyFloat64 path.
  function tagFromFloat64(a, i) {
    const x = a[i];
    'a'.startsWith('a', x);
    return x;
  }

  const packed = [0.5, ...kBoundaryValues];
  __native_PrepareFunctionForOptimization(tagFromFloat64);
  tagFromFloat64(packed, 1);
  tagFromFloat64(packed, 1);
  __native_OptimizeFunctionOnNextCall(tagFromFloat64);

  for (let i = 0; i < kBoundaryValues.length; i++) {
    assertEquals(kBoundaryValues[i], tagFromFloat64(packed, i + 1));
  }

  function tagFromHoley(a, i) {
    const x = a[i];
    'a'.startsWith('a', x);
    return x;
  }

  // Include 0.5 so the literal stays HOLEY_DOUBLE_ELEMENTS even on 32-bit Smi
  // builds where all kBoundaryValues fit in a Smi.
  const holey = [0, 0.5, , ...kBoundaryValues];
  __native_PrepareFunctionForOptimization(tagFromHoley);
  tagFromHoley(holey, 0);
  tagFromHoley(holey, 0);
  __native_OptimizeFunctionOnNextCall(tagFromHoley);

  for (let i = 0; i < kBoundaryValues.length; i++) {
    assertEquals(kBoundaryValues[i], tagFromHoley(holey, i + 3));
  }
})();
