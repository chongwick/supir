function c0() {
  return __native_WasmArray();
}

class c1 extends c0 {
  h = 1;
}

assertThrows(() => new c1(), TypeError, /WebAssembly objects are opaque/);
