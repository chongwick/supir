let builtin_names = Sandbox.getBuiltinNames();
let id = builtin_names.indexOf("JSToWasmWrapper");

function F0() { }
// Trigger Type Confusion by forcing the JS Function to use the Wasm builtin.
Sandbox.setFunctionCodeToBuiltin(F0, id);
F0();
