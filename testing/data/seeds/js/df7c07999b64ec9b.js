delete String.prototype.concat;

gc();
gc();
gc();
gc();

// This must crash and report an error that Builtin::kStringPrototypeConcat
// is never instantiated.
__native_VerifyGetJSBuiltinState(false);
