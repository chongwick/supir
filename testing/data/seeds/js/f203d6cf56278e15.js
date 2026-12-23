let empty_module = Uint8Array.from([
  0x00, 0x61, 0x73, 0x6d,  // wasm magic
  0x01, 0x00, 0x00, 0x00,  // wasm version
]);
new WebAssembly.Instance(new WebAssembly.Module(empty_module));
