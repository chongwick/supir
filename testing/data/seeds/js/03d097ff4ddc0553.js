function f() { return 42; }
f();

const bytecode_obj = __native_GetBytecode(f);
const invalid_bytecode = new Uint8Array(1);
invalid_bytecode[0] = 0xFF;
bytecode_obj.bytecode = invalid_bytecode.buffer;

__native_InstallBytecode(f, bytecode_obj);

assertUnreachable("Process should have been killed.");
