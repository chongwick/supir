var elements_kind = {
  fast_smi_only            :  'fast smi only elements',
  fast                     :  'fast elements',
  fast_double              :  'fast double elements',
  dictionary               :  'dictionary elements',
}

function getKind(obj) {
  if (__native_HasSmiElements(obj)) return elements_kind.fast_smi_only;
  if (__native_HasObjectElements(obj)) return elements_kind.fast;
  if (__native_HasDoubleElements(obj)) return elements_kind.fast_double;
  if (__native_HasDictionaryElements(obj)) return elements_kind.dictionary;
}

function assertKind(expected, obj, name_opt) {
  assertEquals(expected, getKind(obj), name_opt);
}

(function() {
  function make1() { return new Array(); }
  function make2() { return new Array(); }
  function make3() { return new Array(); }
  function foo(a, i) { a[0] = i; }
  __native_EnsureFeedbackVectorForFunction(make1);
  __native_EnsureFeedbackVectorForFunction(make2);
  __native_EnsureFeedbackVectorForFunction(make3);
  __native_EnsureFeedbackVectorForFunction(foo);
  __native_NeverOptimizeFunction(make1);
  __native_NeverOptimizeFunction(make2);
  __native_NeverOptimizeFunction(make3);
  __native_NeverOptimizeFunction(foo);

  function run_test(maker_function) {
    var one = maker_function();
    assertKind(elements_kind.fast_smi_only, one);
    // Use allocation site tracking to pre-transition allocation site to DOUBLE
    // elements.
    foo(one, 1.5);
    // Newly created arrays should now have DOUBLE elements right away.
    var two = maker_function();
    assertKind(elements_kind.fast_double, two);
  }
  __native_EnsureFeedbackVectorForFunction(run_test);
  __native_NeverOptimizeFunction(run_test);

  // Initialize the KeyedStoreIC in foo; the actual operation will be done
  // in the runtime.
  run_test(make1);
  // Run again; the IC optimistically assumed to only see the transitioned
  // (double-elements) map again, so this will make it polymorphic.
  // The actual operation will again be done in the runtime.
  run_test(make2);
  // Finally, check if the initialized IC honors the AllocationSiteCache.
  run_test(make3);
})();
