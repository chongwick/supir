{
  const warm = Object(0);
  warm.own = 42;
  for (const k in warm) {
  }
}

function readField(x) {
  const n = Number(x);
  const w = Object(n);
  w.own = 42;
  for (const k in w) return n[k];
}

__native_PrepareFunctionForOptimization(readField);
assertEquals(undefined, readField(7));
assertEquals(undefined, readField(1.1));
__native_OptimizeFunctionOnNextCall(readField);
assertEquals(undefined, readField(7));
assertEquals(undefined, readField(1.1));
assertOptimized(readField);

function readFieldCold(x, load) {
  const n = Number(x);
  const w = Object(n);
  w.own = 42;
  for (const k in w) {
    if (load) return n[k];
  }
}

__native_PrepareFunctionForOptimization(readFieldCold);
assertEquals(undefined, readFieldCold(7, false));
assertEquals(undefined, readFieldCold(1.1, false));
__native_OptimizeFunctionOnNextCall(readFieldCold);
assertEquals(undefined, readFieldCold(7, true));
__native_OptimizeFunctionOnNextCall(readFieldCold);
assertEquals(undefined, readFieldCold(1.1, true));

function hasField(x) {
  const n = Number(x);
  const w = Object(n);
  w.own = 42;
  for (const k in w) {
    return Object.prototype.hasOwnProperty.call(n, k);
  }
}

__native_PrepareFunctionForOptimization(hasField);
assertFalse(hasField(7));
assertFalse(hasField(1.1));
__native_OptimizeFunctionOnNextCall(hasField);
assertFalse(hasField(7));
assertFalse(hasField(1.1));
assertOptimized(hasField);

function readWrapper(x) {
  const n = Number(x);
  const w = Object(n);
  w.own = 42;
  for (const k in w) {
    if (Object.prototype.hasOwnProperty.call(w, k)) return w[k];
  }
}

__native_PrepareFunctionForOptimization(readWrapper);
assertEquals(42, readWrapper(7));
assertEquals(42, readWrapper(1.1));
__native_OptimizeFunctionOnNextCall(readWrapper);
assertEquals(42, readWrapper(7));
assertEquals(42, readWrapper(1.1));
assertOptimized(readWrapper);
