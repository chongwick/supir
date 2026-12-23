var elements_kind = {
  fast_smi_only             :  'fast smi only elements',
  fast                      :  'fast elements',
  fast_double               :  'fast double elements',
  dictionary                :  'dictionary elements',
  fixed_int32               :  'fixed int8 elements',
  fixed_uint8               :  'fixed uint8 elements',
  fixed_int16               :  'fixed int16 elements',
  fixed_uint16              :  'fixed uint16 elements',
  fixed_int32               :  'fixed int32 elements',
  fixed_uint32              :  'fixed uint32 elements',
  fixed_float32             :  'fixed float32 elements',
  fixed_float64             :  'fixed float64 elements',
  fixed_uint8_clamped       :  'fixed uint8_clamped elements'
}

function getKind(obj) {
  if (__native_HasSmiElements(obj)) return elements_kind.fast_smi_only;
  if (__native_HasObjectElements(obj)) return elements_kind.fast;
  if (__native_HasDoubleElements(obj)) return elements_kind.fast_double;
  if (__native_HasDictionaryElements(obj)) return elements_kind.dictionary;

  if (__native_HasFixedInt8Elements(obj)) {
    return elements_kind.fixed_int8;
  }
  if (__native_HasFixedUint8Elements(obj)) {
    return elements_kind.fixed_uint8;
  }
  if (__native_HasFixedInt16Elements(obj)) {
    return elements_kind.fixed_int16;
  }
  if (__native_HasFixedUint16Elements(obj)) {
    return elements_kind.fixed_uint16;
  }
  if (__native_HasFixedInt32Elements(obj)) {
    return elements_kind.fixed_int32;
  }
  if (__native_HasFixedUint32Elements(obj)) {
    return elements_kind.fixed_uint32;
  }
  if (__native_HasFixedFloat32Elements(obj)) {
    return elements_kind.fixed_float32;
  }
  if (__native_HasFixedFloat64Elements(obj)) {
    return elements_kind.fixed_float64;
  }
  if (__native_HasFixedUint8ClampedElements(obj)) {
    return elements_kind.fixed_uint8_clamped;
  }
}

function assertKind(expected, obj, name_opt) {
  assertEquals(expected, getKind(obj), name_opt);
}

__native_NeverOptimizeFunction(construct_smis);

// This code exists to eliminate the learning influence of AllocationSites
// on the following tests.
var __sequence = 0;
function make_array_string() {
  this.__sequence = this.__sequence + 1;
  return "/* " + this.__sequence + " */  [0, 0, 0];"
}
function make_array() {
  return eval(make_array_string());
}

__native_EnsureFeedbackVectorForFunction(construct_smis);
function construct_smis() {
  var a = make_array();
  a[0] = 0;  // Send the COW array map to the steak house.
  assertKind(elements_kind.fast_smi_only, a);
  return a;
}

__native_NeverOptimizeFunction(construct_doubles);
__native_EnsureFeedbackVectorForFunction(construct_doubles);
function construct_doubles() {
  var a = construct_smis();
  a[0] = 1.5;
  assertKind(elements_kind.fast_double, a);
  return a;
}

__native_NeverOptimizeFunction(convert_mixed);
__native_EnsureFeedbackVectorForFunction(convert_mixed);
function convert_mixed(array, value, kind) {
  array[1] = value;
  assertKind(kind, array);
  assertEquals(value, array[1]);
}

__native_PrepareFunctionForOptimization(test1);
function test1() {
  // Test transition chain SMI->DOUBLE->FAST (crankshafted function will
  // transition to FAST directly).
  var smis = construct_smis();
  convert_mixed(smis, 1.5, elements_kind.fast_double);

  var doubles = construct_doubles();
  convert_mixed(doubles, "three", elements_kind.fast);

  convert_mixed(construct_smis(), "three", elements_kind.fast);
  convert_mixed(construct_doubles(), "three", elements_kind.fast);

  if (__native_ICsAreEnabled()) {
    // Test that allocation sites allocate correct elements kind initially based
    // on previous transitions.
    smis = construct_smis();
    doubles = construct_doubles();
    convert_mixed(smis, 1, elements_kind.fast);
    convert_mixed(doubles, 1, elements_kind.fast);
    assertTrue(__native_HaveSameMap(smis, doubles));
  }
}

function clear_ic_state() {
  __native_ClearFunctionFeedback(construct_smis);
  __native_ClearFunctionFeedback(construct_doubles);
  __native_ClearFunctionFeedback(convert_mixed);
}

test1();
clear_ic_state();
test1();
clear_ic_state();
__native_OptimizeFunctionOnNextCall(test1);
test1();
clear_ic_state();
