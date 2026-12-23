var elements_kind = {
  packed_smi               :  'packed smi elements',
  packed                   :  'packed elements',
  packed_double            :  'packed double elements',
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
  if (__native_HasSmiElements(obj)) return elements_kind.packed_smi;
  if (__native_HasObjectElements(obj)) return elements_kind.packed;
  if (__native_HasDoubleElements(obj)) return elements_kind.packed_double;
  if (__native_HasDictionaryElements(obj)) return elements_kind.dictionary;
}

function isHoley(obj) {
  if (__native_HasHoleyElements(obj)) return true;
  return false;
}

function assertKind(expected, obj, name_opt) {
  assertEquals(expected, getKind(obj), name_opt);
}

function get_literal(x) {
  var literal = [1, 2, x];
  return literal;
};

__native_PrepareFunctionForOptimization(get_literal);
get_literal(3);
// It's important to store a from before we crankshaft get_literal, because
// allocation site tracking won't be recorded from crankshafted code at all.
a = get_literal(3);
__native_OptimizeFunctionOnNextCall(get_literal);
get_literal(3);
assertOptimized(get_literal);
assertTrue(__native_HasSmiElements(a));
// a is tracked in the AllocationSiteCache so the transition caused by the store
// will affect the boilerplate.
a[0] = 3.5;

// We should have transitioned the boilerplate array to double, and
// crankshafted code should de-opt on the unexpected elements kind
b = get_literal(3);
assertTrue(__native_HasDoubleElements(b));
assertEquals([1, 2, 3], b);
assertUnoptimized(get_literal);

// Optimize again
__native_PrepareFunctionForOptimization(get_literal);
get_literal(3);
__native_OptimizeFunctionOnNextCall(get_literal);
b = get_literal(3);
assertTrue(__native_HasDoubleElements(b));
assertOptimized(get_literal);


// Test: make sure allocation site information is updated through a
// transition from SMI->DOUBLE->PACKED
(function() {
  function bar(a, b, c) {
    return [a, b, c];
  }

  a = bar(1, 2, 3);
  a[0] = 3.5;
  a[1] = 'hi';
  b = bar(1, 2, 3);
  assertKind(elements_kind.packed, b);
})();


(function changeOptimizedEmptyArrayKind() {
  function f() {
    return new Array();
  };
  __native_PrepareFunctionForOptimization(f);
  var a = f();
  assertKind('packed smi elements', a);
  a = f();
  assertKind('packed smi elements', a);
  a = f();
  a.push(0.5);
  assertKind('packed double elements', a);
  __native_OptimizeFunctionOnNextCall(f);
  a = f();
  assertKind('packed double elements', a);
})();

(function changeOptimizedArrayLiteralKind() {
  function f() {
    return [1, 2];
  };
  __native_PrepareFunctionForOptimization(f);
  var a = f();
  assertKind('packed smi elements', a);

  a = f();
  a.push(0.5);
  assertKind('packed double elements', a);

  a = f();
  assertKind('packed double elements', a);
  assertFalse(isHoley(a));

  a = f();
  a.push(undefined);
  assertKind('packed elements', a);
  assertFalse(isHoley(a));

  a = f();
  assertKind('packed elements', a);
  assertFalse(isHoley(a));

  __native_OptimizeFunctionOnNextCall(f);

  a = f();
  assertKind('packed elements', a);
  assertFalse(isHoley(a));

  a = f();
  assertKind('packed elements', a);
  assertFalse(isHoley(a));
})();

(function changeOptimizedEmptyArrayLiteralKind() {
  function f() {
    return [];
  };
  __native_PrepareFunctionForOptimization(f);
  var a = f();
  assertKind('packed smi elements', a);
  assertFalse(isHoley(a));

  a = f();
  a.push(0.5);
  assertKind('packed double elements', a);
  assertFalse(isHoley(a));

  a = f();
  assertKind('packed double elements', a);
  assertFalse(isHoley(a));

  __native_OptimizeFunctionOnNextCall(f);

  a = f();
  assertKind('packed double elements', a);
  assertFalse(isHoley(a));

  a = f();
  assertKind('packed double elements', a);
  assertFalse(isHoley(a));
})();

(function changeEmptyArrayLiteralKind2() {
  function f() {
    var literal = [];
    __native_HeapObjectVerify(literal);
    return literal;
  };
  __native_PrepareFunctionForOptimization(f);
  var a = f();
  assertKind('packed smi elements', a);
  assertFalse(isHoley(a));

  a = f();
  a.push(0.5);
  assertKind('packed double elements', a);
  assertFalse(isHoley(a));

  a = f();
  assertKind('packed double elements', a);
  assertFalse(isHoley(a));

  a = f();
  a.push(undefined);
  assertKind('packed elements', a);
  assertFalse(isHoley(a));

  a = f();
  assertKind('packed elements', a);
  assertFalse(isHoley(a));

  a = f();
  a[10] = 1;
  assertKind('packed elements', a);
  assertTrue(isHoley(a));

  a = f();
  assertKind('packed elements', a);
  assertTrue(isHoley(a));

  a = f();
  a[10000] = 1;
  assertKind('dictionary elements', a);
  assertFalse(isHoley(a));

  a = f();
  assertKind('packed elements', a);
  assertTrue(isHoley(a));
})();
