var buf = new ArrayBuffer(0x10000);
var arr = new Uint8Array(buf).fill(55);
var tmp = {};
tmp[Symbol.toPrimitive] = function () {
  __native_ArrayBufferDetach(arr.buffer);
  return 50;
}
assertThrows(function() {
  arr.copyWithin(tmp);
}, TypeError);
