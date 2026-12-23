const kSmiMax = (1 << 30) - 1;

(function testTypedArrayBounds() {
  function sumFrom(ta, start, n) {
    let idx = start | 0;
    let s = 0;
    for (let i = 0; i < n; i++) {
      s += ta[++idx];
    }
    return s;
  }

  const ta = new Uint8Array([1, 2, 3, 4, 5]);
  __native_PrepareFunctionForOptimization(sumFrom);
  assertEquals(9, sumFrom(ta, 0, 3));
  assertEquals(9, sumFrom(ta, 0, 3));
  __native_OptimizeFunctionOnNextCall(sumFrom);
  assertEquals(9, sumFrom(ta, 0, 3));
  assertOptimized(sumFrom);

  assertTrue(Number.isNaN(sumFrom(ta, -5, 2)));
})();

(function testInt32IsSmi() {
  function storeAndAdd(smiArr, start, n, add) {
    let idx = start | 0;
    let s = 0;
    for (let i = 0; i < n; i++) {
      smiArr[0] = idx;
      if (add) s += idx + 1;
      idx = (idx + 3) | 0;
    }
    return s;
  }

  const smiArr = [0];
  __native_PrepareFunctionForOptimization(storeAndAdd);
  assertEquals(15, storeAndAdd(smiArr, 1, 3, true));
  assertEquals(0, storeAndAdd(smiArr, 1, 3, false));
  __native_OptimizeFunctionOnNextCall(storeAndAdd);
  assertEquals(15, storeAndAdd(smiArr, 1, 3, true));
  assertOptimized(storeAndAdd);

  assertEquals(kSmiMax + 1, storeAndAdd(smiArr, kSmiMax, 1, true));
  assertEquals(kSmiMax, smiArr[0]);
  assertEquals(kSmiMax + 2, storeAndAdd(smiArr, kSmiMax + 1, 1, true));
  assertEquals(kSmiMax + 1, smiArr[0]);
})();

(function testUint32IsSmi() {
  function startsWithAt(s, v, add) {
    const u = v >>> 0;
    const r = s.startsWith('b', u);
    if (add) return u + 1;
    return r;
  }

  __native_PrepareFunctionForOptimization(startsWithAt);
  assertEquals(true, startsWithAt('abc', 1, false));
  assertEquals(2, startsWithAt('abc', 1, true));
  __native_OptimizeFunctionOnNextCall(startsWithAt);
  assertEquals(2, startsWithAt('abc', 1, true));
  assertOptimized(startsWithAt);

  assertEquals(kSmiMax + 1, startsWithAt('abc', kSmiMax, true));
  assertEquals(2 ** 32, startsWithAt('abc', -1, true));
})();

(function testIntPtrIsSmi() {
  function startsWithAtLength(s, ta, add) {
    const l = ta.length;
    const r = s.startsWith('b', l);
    if (add) return l + 1;
    return r;
  }

  const ta = new Uint8Array(1);
  __native_PrepareFunctionForOptimization(startsWithAtLength);
  assertEquals(true, startsWithAtLength('abc', ta, false));
  assertEquals(2, startsWithAtLength('abc', ta, true));
  __native_OptimizeFunctionOnNextCall(startsWithAtLength);
  assertEquals(2, startsWithAtLength('abc', ta, true));
  assertOptimized(startsWithAtLength);
})();

var constGlobal = 5;
(function testValueEqualsInt32() {
  function storeAndAdd(v, add) {
    v = v | 0;
    constGlobal = v;
    if (add) return v + 1;
    return 0;
  }

  __native_PrepareFunctionForOptimization(storeAndAdd);
  assertEquals(6, storeAndAdd(5, true));
  assertEquals(0, storeAndAdd(5, false));
  __native_OptimizeFunctionOnNextCall(storeAndAdd);
  assertEquals(6, storeAndAdd(5, true));
  assertOptimized(storeAndAdd);

  assertEquals(8, storeAndAdd(7, true));
  assertEquals(7, constGlobal);
})();
