globalThis.eSmi = 0;

function singleInputPhiSmi(c) {
  let x = 0;
  for (let i = 0; i < 1; i++) {
    for (let j = 0; j < 0; j++) {}
    if (c) break;
    if (c == 1) x = 1;
  }
  globalThis.eSmi = x;
  return x != null;
}

__native_PrepareFunctionForOptimization(singleInputPhiSmi);
assertTrue(singleInputPhiSmi(true));
assertTrue(singleInputPhiSmi(true));
__native_OptimizeMaglevOnNextCall(singleInputPhiSmi);
assertTrue(singleInputPhiSmi(true));

globalThis.eFloat = -0;

function singleInputPhiHeapNumber(c) {
  let x = -0;
  for (let i = 0; i < 1; i++) {
    for (let j = 0; j < 0; j++) {}
    if (c) break;
    if (c == 1) x = 1.5;
  }
  globalThis.eFloat = x;
  return x != null;
}

__native_PrepareFunctionForOptimization(singleInputPhiHeapNumber);
assertTrue(singleInputPhiHeapNumber(true));
assertTrue(singleInputPhiHeapNumber(true));
__native_OptimizeMaglevOnNextCall(singleInputPhiHeapNumber);
assertTrue(singleInputPhiHeapNumber(true));

globalThis.eBool = true;

function singleInputPhiRootConstant(c) {
  let x = true;
  for (let i = 0; i < 1; i++) {
    for (let j = 0; j < 0; j++) {}
    if (c) break;
    if (c == 1) x = false;
  }
  globalThis.eBool = x;
  return !x;
}

__native_PrepareFunctionForOptimization(singleInputPhiRootConstant);
assertFalse(singleInputPhiRootConstant(true));
assertFalse(singleInputPhiRootConstant(true));
__native_OptimizeMaglevOnNextCall(singleInputPhiRootConstant);
assertFalse(singleInputPhiRootConstant(true));

globalThis.eStr = "hello";

function singleInputPhiHeapConstant(c) {
  let x = "hello";
  for (let i = 0; i < 1; i++) {
    for (let j = 0; j < 0; j++) {}
    if (c) break;
    if (c == 1) x = "world";
  }
  globalThis.eStr = x;
  return x != null;
}

__native_PrepareFunctionForOptimization(singleInputPhiHeapConstant);
assertTrue(singleInputPhiHeapConstant(true));
assertTrue(singleInputPhiHeapConstant(true));
__native_OptimizeMaglevOnNextCall(singleInputPhiHeapConstant);
assertTrue(singleInputPhiHeapConstant(true));

const ta = new Uint8Array(new ArrayBuffer(128));
globalThis.eIntPtr = 128;

function repeatedIntPtrConstStore() {
  const len = ta.length;
  globalThis.eIntPtr = len;
  globalThis.eIntPtr = len;
  return len != null;
}

__native_PrepareFunctionForOptimization(repeatedIntPtrConstStore);
assertTrue(repeatedIntPtrConstStore());
assertTrue(repeatedIntPtrConstStore());
__native_OptimizeMaglevOnNextCall(repeatedIntPtrConstStore);
assertTrue(repeatedIntPtrConstStore());
