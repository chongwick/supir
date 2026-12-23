var ab = new ArrayBuffer(10);
ab.constructor = { get [Symbol.species]() { __native_ArrayBufferDetach(ab); return ArrayBuffer; } };
assertThrows(() => ab.slice(0), TypeError);

// Detached target
class DetachedArrayBuffer extends ArrayBuffer {
  constructor(...args) {
    super(...args);
    __native_ArrayBufferDetach(this);
  }
}

var ab2 = new ArrayBuffer(10);
ab2.constructor = DetachedArrayBuffer;
assertThrows(() => ab2.slice(0), TypeError);
