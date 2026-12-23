assertTrue(typeof __native_WasmStruct() === "object");
assertTrue(typeof __native_WasmArray() === "object");

// Printing a wasm object causes a TypeError.
// In --jitless mode (needed for differential fuzzing), the wasm object is
// replaced with a frozen empty object, reproducing the same behavior).
assertThrows(() => print(__native_WasmStruct()), TypeError);
assertThrows(() => print(__native_WasmArray()), TypeError);
