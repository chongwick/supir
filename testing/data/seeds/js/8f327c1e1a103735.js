const lookupStart = new Uint8Array(10);
const receiver = new Uint8Array(3);
const home = {
  __proto__: lookupStart,
  getLength() { return super.length; },
};
const getLength = home.getLength;

__native_PrepareFunctionForOptimization(getLength);
assertEquals(3, getLength.call(receiver));
assertEquals(3, getLength.call(receiver));
__native_OptimizeFunctionOnNextCall(getLength);
assertEquals(3, getLength.call(receiver));
assertOptimized(getLength);

assertEquals(4, getLength.call(new Uint16Array(4)));
assertThrows(() => getLength.call({}), TypeError);
assertEquals(3, getLength.call(receiver));
assertOptimized(getLength);
