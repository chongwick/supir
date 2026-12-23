function foo(first_run) {
  let o = { x: 0 };
  if (first_run) assertTrue(__native_HasOwnConstDataProperty(o, 'x'));
  Object.defineProperty(o, 'x', { writable: false });
  delete o.x;
  o.x = 23;
  if (__native_IsDictPropertyConstTrackingEnabled() && !__native_HasFastProperties(o)) {
    // Adding a property to a dictionary-mode object initializes it as constant
    // when V8_DICT_PROPERTY_CONST_TRACKING is enabled.
    return;
  }
  if (first_run) assertFalse(__native_HasOwnConstDataProperty(o, 'x'));
}
__native_PrepareFunctionForOptimization(foo);
foo(true);
foo(false);
__native_OptimizeFunctionOnNextCall(foo);
foo(false);
