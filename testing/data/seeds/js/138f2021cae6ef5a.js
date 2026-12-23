function f() { return 42; }
f();

const bytecode_obj = __native_GetBytecode(f);
bytecode_obj.bytecode = new ArrayBuffer(0);

__native_InstallBytecode(f, bytecode_obj);

assertUnreachable("Process should have been killed.");
