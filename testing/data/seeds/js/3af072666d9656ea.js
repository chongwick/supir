const shared_string = __native_ShareObject("sample string");
assertEquals("sample string", shared_string);
assertTrue(__native_IsInWritableSharedSpace(shared_string));

const shared_number = __native_ShareObject(123.45);
assertEquals(123.45, shared_number);
assertTrue(__native_IsInWritableSharedSpace(shared_number));

const shared_smi = __native_ShareObject(123);
assertEquals(123, shared_smi);
assertFalse(__native_IsInWritableSharedSpace(shared_smi));

const shared_bool = __native_ShareObject(true);
assertTrue(shared_bool);
assertFalse(__native_IsInWritableSharedSpace(shared_bool));

const shared_null = __native_ShareObject(null);
assertEquals(null, shared_null);
assertFalse(__native_IsInWritableSharedSpace(shared_null));

const shared_undefined = __native_ShareObject(undefined);
assertEquals(undefined, shared_undefined);
assertFalse(__native_IsInWritableSharedSpace(shared_undefined));

// Negative tests: These objects are non-sharable, when fuzzing, these should
// not cause crashes.
assertEquals(undefined, __native_ShareObject({}));
assertEquals(undefined, __native_ShareObject([]));
assertEquals(undefined, __native_ShareObject(() => null));
assertEquals(undefined, __native_ShareObject(Math));
// These primitive types aren't supported by the shared heap yet.
assertEquals(undefined, __native_ShareObject(1n));
assertEquals(undefined, __native_ShareObject(Symbol("my symbol")));
// Just testing the exposed API.
assertEquals(undefined, __native_ShareObject()); // too few arguments
assertEquals(1, __native_ShareObject(1, 2));     // too many arguments
