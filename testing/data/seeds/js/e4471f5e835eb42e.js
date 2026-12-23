var elements_kind = {
  fast_smi_only            :  'fast smi only elements',
  fast                     :  'fast elements',
  fast_double              :  'fast double elements',
  dictionary               :  'dictionary elements',
  external_byte            :  'external byte elements',
  external_unsigned_byte   :  'external unsigned byte elements',
  external_short           :  'external short elements',
  external_unsigned_short  :  'external unsigned short elements',
  external_int             :  'external int elements',
  external_unsigned_int    :  'external unsigned int elements',
  external_float           :  'external float elements',
  external_double          :  'external double elements',
  external_pixel           :  'external pixel elements'
}

function getKind(obj) {
  if (__native_HasSmiElements(obj)) return elements_kind.fast_smi_only;
  if (__native_HasObjectElements(obj)) return elements_kind.fast;
  if (__native_HasDoubleElements(obj)) return elements_kind.fast_double;
  if (__native_HasDictionaryElements(obj)) return elements_kind.dictionary;
}

function isHoley(obj) {
  if (__native_HasHoleyElements(obj)) return true;
  return false;
}

function assertKind(expected, obj, name_opt) {
  assertEquals(expected, getKind(obj), name_opt);
}

// Test: ensure that crankshafted array constructor sites are deopted
// if another function is used.
(function() {
  function bar0(t) {
    return new t();
  }
  __native_PrepareFunctionForOptimization(bar0);
  a = bar0(Array);
  a[0] = 3.5;
  b = bar0(Array);
  assertKind(elements_kind.fast_double, b);
  __native_OptimizeFunctionOnNextCall(bar0);
  b = bar0(Array);
  assertKind(elements_kind.fast_double, b);
  assertOptimized(bar0);
  // bar0 should deopt
  b = bar0(Object);
  assertUnoptimized(bar0);
  __native_PrepareFunctionForOptimization(bar0);
  // When it's re-optimized, we should call through the full stub
  bar0(Array);
  __native_OptimizeFunctionOnNextCall(bar0);
  b = bar0(Array);
  // We also lost our ability to record kind feedback, as the site
  // is megamorphic now.
  assertKind(elements_kind.fast_smi_only, b);
  assertOptimized(bar0);
  b[0] = 3.5;
  c = bar0(Array);
  assertKind(elements_kind.fast_smi_only, c);
})();


// Test: When a method with array constructor is crankshafted, the type
// feedback for elements kind is baked in. Verify that transitions don't
// change it anymore
(function() {
  function bar() {
    return new Array();
  }
  __native_PrepareFunctionForOptimization(bar);
  a = bar();
  bar();
  __native_OptimizeFunctionOnNextCall(bar);
  b = bar();
  assertOptimized(bar);
  b[0] = 3.5;
  c = bar();
  assertKind(elements_kind.fast_smi_only, c);
  assertOptimized(bar);
})();


// Test: create arrays in two contexts, verifying that the correct
// map for Array in that context will be used.
(function() {
  function bar() { return new Array(); }
  __native_PrepareFunctionForOptimization(bar);
  bar();
  bar();
  __native_OptimizeFunctionOnNextCall(bar);
  a = bar();
  assertTrue(a instanceof Array);

  var contextB = Realm.create();
  Realm.eval(contextB,
      "function bar2() { return new Array(); }; __native_PrepareFunctionForOptimization(bar2)");
  Realm.eval(contextB, "bar2(); bar2();");
  Realm.eval(contextB, "__native_OptimizeFunctionOnNextCall(bar2);");
  Realm.eval(contextB, "bar2();");
  assertFalse(Realm.eval(contextB, "bar2();") instanceof Array);
  assertTrue(Realm.eval(contextB, "bar2() instanceof Array"));
})();

// Test: create array with packed feedback, then optimize function, which
// should deal with arguments that create holey arrays.
(function() {
  function bar(len) { return new Array(len); }
  __native_PrepareFunctionForOptimization(bar);
  bar(0);
  bar(0);
  __native_OptimizeFunctionOnNextCall(bar);
  a = bar(0);
  assertOptimized(bar);
  assertTrue(isHoley(a));
  a = bar(1);  // ouch!
  assertOptimized(bar);
  assertTrue(isHoley(a));
  a = bar(100);
  assertTrue(isHoley(a));
  a = bar(0);
  assertOptimized(bar);
  assertTrue(isHoley(a));
})();

// Test: Make sure that crankshaft continues with feedback for large arrays.
(function() {
  function bar(len) { return new Array(len); }
  __native_PrepareFunctionForOptimization(bar);
  var size = 100001;
  // Perform a gc, because we are allocating a very large array and if a gc
  // happens during the allocation we could lose our AllocationSiteCache entry.
  gc();
  bar(size)[0] = 'string';
  var res = bar(size);
  assertKind(elements_kind.fast, bar(size));
    __native_OptimizeFunctionOnNextCall(bar);
  assertKind(elements_kind.fast, bar(size));
  // But there is a limit, based on the size of the old generation, currently
  // 22937600, but double it to prevent the test being too brittle.
  var large_size = 22937600 * 2;
  assertKind(elements_kind.dictionary, bar(large_size));
})();
