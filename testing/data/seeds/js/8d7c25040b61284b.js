function f() {
  return 1;
}

f();
const bytecodeObj = __native_GetBytecode(f);

bytecodeObj.parameter_count = 0;

__native_InstallBytecode(f, bytecodeObj);

assertUnreachable("Process should have been killed.");
