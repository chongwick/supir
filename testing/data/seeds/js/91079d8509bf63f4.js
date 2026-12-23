function f(value) {
  if (__native_IsJSReceiver(value)) {
    if ((__native_IsArray(value))) assertTrue(false);
  }
}
f(new String("bar"));

// HIsNull.
function h(value) {
  if (value == null) {
    if (value === null) assertTrue(false);
  }
}
h(undefined);
