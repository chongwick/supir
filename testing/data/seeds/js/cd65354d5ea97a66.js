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

function assertHoley(obj, name_opt) {
  assertEquals(true, isHoley(obj), name_opt);
}

function assertNotHoley(obj, name_opt) {
  assertEquals(false, isHoley(obj), name_opt);
}

// Create a new closure that inlines Array.prototype.filter().
function create(a) {
  return function() {
    return a.filter(x => false);
  }
}

function runTest(test, kind, holey_predicate) {

  // Verify built-in implementation produces correct results.
  __native_PrepareFunctionForOptimization(test);
  let a = test();
  assertKind(kind, a);
  holey_predicate(a);
  test();
  test();
  __native_OptimizeFunctionOnNextCall(test);

  // Now for optimized code.
  a = test();
  assertKind(kind, a);
  holey_predicate(a);
}

function chooseHoleyPredicate(a) {
  return isHoley(a) ? assertHoley : assertNotHoley;
}

(function() {
  let data = [];

  // Packed literal arrays.
  data.push(() => [1, 2, 3]);
  data.push(() => [true, true, false]);
  data.push(() => [1.0, 1.5, 3.5]);
  // Holey literal arrays.
  data.push(() => { let obj = [1,, 3]; obj[1] = 2; return obj; });
  data.push(() => { let obj = [true,, false]; obj[1] = true; return obj; });
  data.push(() => { let obj = [1.0,, 3.5]; obj[1] = 1.5; return obj; });
  // Packed constructed arrays.
  data.push(() => new Array(1, 2, 3));
  data.push(() => new Array(true, true, false));
  data.push(() => new Array(1.0, 1.5, 3.5));

  // Holey constructed arrays.
  data.push(() => {
    let obj = new Array(3);
    obj[0] = 1;
    obj[1] = 2;
    obj[2] = 3;
    return obj;
  });

  data.push(() => {
    let obj = new Array(3);
    obj[0] = true;
    obj[1] = true;
    obj[2] = false;
    return obj;
  });

  data.push(() => {
    let obj = new Array(3);
    obj[0] = 1.0;
    obj[1] = 1.5;
    obj[2] = 3.5;
    return obj;
  });

  for (datum of data) {
    let a = datum();
    // runTest(create(a), getKind(a), chooseHoleyPredicate(a));
    let f = function() { return a.filter(x => false); }
    runTest(f, getKind(a), chooseHoleyPredicate(a));
   }
})();
