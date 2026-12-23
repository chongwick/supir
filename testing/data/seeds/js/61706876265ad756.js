Object.defineProperty(Uint8Array.prototype.__proto__, "length", {
  get() {
    return 42;
  }
});
let ta = new Uint8Array();
let ta_iter = ta[Symbol.iterator]();
__native_ArrayBufferDetach(ta.buffer);
assertThrows(() => ta_iter.next().value, TypeError);
