function foo(first_run) {
  let o = { x: 0 };
  if (first_run) assertTrue(__native_HasOwnConstDataProperty(o, 'x'));
  Object.defineProperty(o, 'x', { get() { return 1; }, configurable: true, enumerable: true });
  delete o.x;
  o.x = 23;

  if (__native_IsDictPropertyConstTrackingEnabled()) {
    // TODO(11248, ishell) Adding a property always sets it to constant if
    // V8_DICT_PROPERTY_CONST_TRACKING is enabled, even if the property was
    // deleted before and is re-added. See
    // LookupIterator::PrepareTransitionToDataProperty, specically the usage of
    // PropertyDetails::kConstIfDictConstnessTracking in there.
    return;
  }

  if (first_run) assertFalse(__native_HasOwnConstDataProperty(o, 'x'));
}
__native_PrepareFunctionForOptimization(foo);
foo(true);
foo(false);
__native_OptimizeFunctionOnNextCall(foo);
foo(false);
