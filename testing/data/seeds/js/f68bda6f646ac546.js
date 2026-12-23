const generated_module = __native_WasmGenerateRandomModule();
if (typeof WebAssembly == "object") {
  assertInstanceof(generated_module, WebAssembly.Module);
} else {
  // Jitless etc.
  assertSame(generated_module, undefined);
}
