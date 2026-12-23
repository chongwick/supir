const bigUintTa = new BigUint64Array(new ArrayBuffer(64), 16, 4);
const home = {
  __proto__: Int16Array.prototype,
  getLength() {
    return super.length;
  },
};
const getLength = home.getLength;

function callGetLength(x) {
  return getLength.call(x);
}

__native_PrepareFunctionForOptimization(getLength);
__native_PrepareFunctionForOptimization(callGetLength);
assertEquals(4, callGetLength(bigUintTa));
assertEquals(4, callGetLength(bigUintTa));
__native_OptimizeFunctionOnNextCall(callGetLength);
assertEquals(4, callGetLength(bigUintTa));
assertOptimized(callGetLength);

// Swap prototype to a TypedArray instance; super.length must still use the
// receiver (bigUintTa) rather than the lookup-start object (Int16Array(1)).
Object.setPrototypeOf(home, new Int16Array(1));

assertEquals(4, callGetLength(bigUintTa));
assertEquals(4, callGetLength(bigUintTa));
__native_OptimizeFunctionOnNextCall(callGetLength);
assertEquals(4, callGetLength(bigUintTa));
assertOptimized(callGetLength);

// Different TypedArray kind and incompatible receiver should both behave
// according to the receiver without deopting.
assertEquals(7, callGetLength(new Uint16Array(7)));
assertThrows(() => callGetLength({}), TypeError);
assertEquals(4, callGetLength(bigUintTa));
assertOptimized(callGetLength);
