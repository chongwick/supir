const f64 = new Float64Array(1);
const u64 = new BigUint64Array(f64.buffer);

function assertQuietNan(x) {
  f64[0] = x;
  const bits = u64[0];
  assertTrue((bits & 0x7FF0000000000000n) === 0x7FF0000000000000n);
  assertTrue((bits & 0x000FFFFFFFFFFFFFn) !== 0n);  // A NaN, not an infinity.
  assertTrue((bits & 0x0008000000000000n) !== 0n);  // Quiet.
}

// Into a holey double array, which is what an element that is undefined makes
// the literal below.
(function() {
  function call(f) {
    try {
      return f();
    } catch (e) {
    }
  }
  function f() {
    const nan = call(() => Math.atanh(42));
    const undef = call();
    return [nan, undef];
  }
  __native_PrepareFunctionForOptimization(call);
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeMaglevOnNextCall(f);

  const a = f();
  assertQuietNan(a[0]);
  assertEquals(undefined, a[1]);
})();

// And into a packed one.
(function() {
  function f() {
    return [Math.atanh(42), 1.5];
  }
  __native_PrepareFunctionForOptimization(f);
  f();
  __native_OptimizeMaglevOnNextCall(f);

  const a = f();
  assertQuietNan(a[0]);
  assertEquals(1.5, a[1]);
})();

// A HeapNumber holding a signalling NaN reaches the store as an untagged phi
// input instead, which the phi representation selector has to silence for the
// same reason.
(function() {
  const buf = new ArrayBuffer(8);
  new BigUint64Array(buf)[0] = 0x7FF4000000000000n;
  const snan = new Float64Array(buf)[0];

  function f(out, i, c) {
    let x;
    if (c) {
      x = snan;
    } else {
      x = out[3];
    }
    out[i] = x;
  }
  const out = [1.5, 2.5, , 3.5];
  __native_PrepareFunctionForOptimization(f);
  f(out, 0, false);
  f(out, 0, true);
  __native_OptimizeMaglevOnNextCall(f);

  f(out, 0, true);
  assertQuietNan(out[0]);
})();
