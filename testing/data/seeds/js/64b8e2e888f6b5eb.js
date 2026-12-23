const builtin_names = Sandbox.getBuiltinNames();

var f0 = BigInt;  // constructor with kDontAdaptArgumentsSentinel.

// ConstructFunction is used as a dummy (intentionally classified as
// DisabledFlagDependent). See Builtins::GetJSBuiltinState().
Sandbox.setFunctionCodeToBuiltin(
    f0, builtin_names.indexOf('ConstructFunction'));
assertUnreachable();
