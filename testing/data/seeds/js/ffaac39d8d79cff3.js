(function TestGenerateRandomModule() {
  print(arguments.callee.name);
  assertInstanceof(__native_WasmGenerateRandomModule(), WebAssembly.Module);
  assertInstanceof(__native_WasmGenerateRandomModule(4), WebAssembly.Module);
  assertInstanceof(__native_WasmGenerateRandomModule(4.2), WebAssembly.Module);
  assertInstanceof(
      __native_WasmGenerateRandomModule(new Uint8Array([11, 27])), WebAssembly.Module);
  assertInstanceof(
      __native_WasmGenerateRandomModule(new Uint8Array([11, 27]).buffer),
      WebAssembly.Module);
})();
