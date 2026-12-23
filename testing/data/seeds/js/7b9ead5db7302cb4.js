function GetWebAssembly() {
  return WebAssembly;
}

let WASM_ON_BY_DEFAULT = true;

if (WASM_ON_BY_DEFAULT) {
  try {
    assertFalse(undefined === GetWebAssembly());
  } catch (e) {
    assertTrue(false);
  }
} else {
  assertThrows(GetWebAssembly);
}
