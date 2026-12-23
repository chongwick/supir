const kJSArrayType = Sandbox.getInstanceTypeIdFor("JS_ARRAY_TYPE");
const kJSArrayLengthOffset = Sandbox.getFieldOffset(kJSArrayType, "length");

let memory = new DataView(new Sandbox.MemoryView(0, 0x100000000));

let array = [0.0, 1.1, 2.2, 3.3, 4.4];

// Corrupt the length of the JSArray and change it to a large value.
memory.setUint32(
    Sandbox.getAddressOf(array) + kJSArrayLengthOffset,
    0x10000,
    true);

// Try to push nothing, which should succeed and not crash in any way.
array.push();
