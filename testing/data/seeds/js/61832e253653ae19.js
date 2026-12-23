function TestModule(module) {
  assertInstanceof(module, WebAssembly.Module);
  try {
    // The module may import functions (e.g. "wasm:js-string" for WasmGC
    // modules); provide stubs, they are never called here.
    const imports = {};
    for (const {module: mod, name, kind} of WebAssembly.Module.imports(module)) {
      if (kind !== 'function') throw new Error('unexpected import ' + kind);
      (imports[mod] ??= {})[name] = () => 0;
    }
    const instance = new WebAssembly.Instance(module, imports);
    __native_WasmTierUpFunction(instance.exports.main);
  } catch (e) {
    if (!(e instanceof RangeError) || !e.message.includes('Out of memory')) {
      throw e;
    }
  }
}

(function TestGenerateRandomRevecModule() {
  print(arguments.callee.name);
  TestModule(__native_WasmGenerateRandomRevecModule());
  TestModule(__native_WasmGenerateRandomRevecModule(4));
  TestModule(__native_WasmGenerateRandomRevecModule(4.2));
  TestModule(__native_WasmGenerateRandomRevecModule(new Uint8Array([11, 27])));
  TestModule(__native_WasmGenerateRandomRevecModule(new Uint8Array([11, 27]).buffer));
})();
