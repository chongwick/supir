const kMaxByteLength = __native_ArrayBufferMaxByteLength();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / Int8Array.BYTES_PER_ELEMENT;
    try { new Int8Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new Int8Array', foo());
  assertContains('new Int8Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new Int8Array', foo());
})();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / Uint8Array.BYTES_PER_ELEMENT;
    try { new Uint8Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new Uint8Array', foo());
  assertContains('new Uint8Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new Uint8Array', foo());
})();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / Uint8ClampedArray.BYTES_PER_ELEMENT;
    try { new Uint8ClampedArray(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new Uint8ClampedArray', foo());
  assertContains('new Uint8ClampedArray', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new Uint8ClampedArray', foo());
})();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / Int16Array.BYTES_PER_ELEMENT;
    try { new Int16Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new Int16Array', foo());
  assertContains('new Int16Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new Int16Array', foo());
})();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / Uint16Array.BYTES_PER_ELEMENT;
    try { new Uint16Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new Uint16Array', foo());
  assertContains('new Uint16Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new Uint16Array', foo());
})();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / Int32Array.BYTES_PER_ELEMENT;
    try { new Int32Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new Int32Array', foo());
  assertContains('new Int32Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new Int32Array', foo());
})();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / Uint32Array.BYTES_PER_ELEMENT;
    try { new Uint32Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new Uint32Array', foo());
  assertContains('new Uint32Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new Uint32Array', foo());
})();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / Float32Array.BYTES_PER_ELEMENT;
    try { new Float32Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new Float32Array', foo());
  assertContains('new Float32Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new Float32Array', foo());
})();


(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / Float64Array.BYTES_PER_ELEMENT;
    try { new Float64Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new Float64Array', foo());
  assertContains('new Float64Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new Float64Array', foo());
})();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / BigInt64Array.BYTES_PER_ELEMENT;
    try { new BigInt64Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new BigInt64Array', foo());
  assertContains('new BigInt64Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new BigInt64Array', foo());
})();

(function() {
  function foo() {
    const kMaxLength = kMaxByteLength / BigUint64Array.BYTES_PER_ELEMENT;
    try { new BigUint64Array(kMaxLength + 1); } catch (e) { return e.stack; }
  }

  __native_PrepareFunctionForOptimization(foo);
  assertContains('new BigUint64Array', foo());
  assertContains('new BigUint64Array', foo());
  __native_OptimizeFunctionOnNextCall(foo);
  assertContains('new BigUint64Array', foo());
})();
