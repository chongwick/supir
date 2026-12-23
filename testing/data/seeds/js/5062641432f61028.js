var typedArrayConstructors = [
  Uint8Array,
  Int8Array,
  Uint16Array,
  Int16Array,
  Uint32Array,
  Int32Array,
  Uint8ClampedArray,
  Float32Array,
  Float64Array
];

for (constructor of typedArrayConstructors) {
  var ta = new constructor(10);
  __native_ArrayBufferDetach(ta.buffer);
  assertThrows(() => constructor.from(ta), TypeError);
}
