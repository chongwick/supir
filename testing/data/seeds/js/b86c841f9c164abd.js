function allocateArray() {
  return [1, 2, 3];
}
__native_PrepareFunctionForOptimization(allocateArray);

let a1 = allocateArray();
a1[0] = 0.5;

let a2 = allocateArray();

// Check whether the configuration supports allocation site tracking.
let tracksElementsTransition = __native_HasDoubleElements(a2);

function accessArray(a) {
  return a[0];
}
__native_PrepareFunctionForOptimization(accessArray);

let doubleArray = [1.5, 2.5, 3.5];
let smiArray = [1, 2, 3];

// Make the feedback polymorphic (PACKED_DOUBLE_ELEMENTS, PACKED_SMI_ELEMENTS).
accessArray(doubleArray);
accessArray(smiArray);

let smiArray2 = [4, 5, 6];
assertTrue(__native_HasSmiElements(smiArray2));
accessArray(smiArray2);

if (tracksElementsTransition) {
  // Loading the element updated the elements kind.
  assertTrue(__native_HasDoubleElements(smiArray2));
}

// Simple map-change transitions (sharing the same backing store representation)
// must not transition elements kinds or pollute AllocationSites on loads.
(function TestNoSimpleMapChangeTransitionOnLoad() {
  // 1. PACKED_ELEMENTS -> HOLEY_ELEMENTS
  function makePackedObjectArray() {
    return ['a', 'b'];
  }
  __native_PrepareFunctionForOptimization(makePackedObjectArray);
  function loadPackedOrHoleyObject(a) {
    return a[0];
  }
  __native_PrepareFunctionForOptimization(loadPackedOrHoleyObject);

  let holeyObjectArray = ['x', , 'z'];
  assertTrue(__native_HasObjectElements(holeyObjectArray));
  assertTrue(__native_HasHoleyElements(holeyObjectArray));

  let packedObj1 = makePackedObjectArray();
  assertTrue(__native_HasObjectElements(packedObj1));
  assertTrue(__native_HasPackedElements(packedObj1));

  loadPackedOrHoleyObject(holeyObjectArray);
  loadPackedOrHoleyObject(packedObj1);

  let packedObj2 = makePackedObjectArray();
  assertTrue(__native_HasPackedElements(packedObj2));
  loadPackedOrHoleyObject(packedObj2);
  assertTrue(__native_HasPackedElements(packedObj2));
  assertTrue(__native_HasPackedElements(makePackedObjectArray()));

  // 2. PACKED_SMI_ELEMENTS -> HOLEY_SMI_ELEMENTS
  function makePackedSmiArray() {
    return [1, 2];
  }
  __native_PrepareFunctionForOptimization(makePackedSmiArray);
  function loadPackedOrHoleySmi(a) {
    return a[0];
  }
  __native_PrepareFunctionForOptimization(loadPackedOrHoleySmi);

  let holeySmiArray = [1, , 3];
  assertTrue(__native_HasSmiElements(holeySmiArray));
  assertTrue(__native_HasHoleyElements(holeySmiArray));

  loadPackedOrHoleySmi(holeySmiArray);
  loadPackedOrHoleySmi(makePackedSmiArray());

  let packedSmi2 = makePackedSmiArray();
  assertTrue(__native_HasSmiElements(packedSmi2));
  assertFalse(__native_HasHoleyElements(packedSmi2));
  loadPackedOrHoleySmi(packedSmi2);
  assertTrue(__native_HasSmiElements(packedSmi2));
  assertFalse(__native_HasHoleyElements(packedSmi2));
  assertFalse(__native_HasHoleyElements(makePackedSmiArray()));

  // 3. PACKED_DOUBLE_ELEMENTS -> HOLEY_DOUBLE_ELEMENTS
  function makePackedDoubleArray() {
    return [1.5, 2.5];
  }
  __native_PrepareFunctionForOptimization(makePackedDoubleArray);
  function loadPackedOrHoleyDouble(a) {
    return a[0];
  }
  __native_PrepareFunctionForOptimization(loadPackedOrHoleyDouble);

  let holeyDoubleArray = [1.5, , 3.5];
  assertTrue(__native_HasDoubleElements(holeyDoubleArray));
  assertTrue(__native_HasHoleyElements(holeyDoubleArray));

  loadPackedOrHoleyDouble(holeyDoubleArray);
  loadPackedOrHoleyDouble(makePackedDoubleArray());

  let packedDouble2 = makePackedDoubleArray();
  assertTrue(__native_HasDoubleElements(packedDouble2));
  assertFalse(__native_HasHoleyElements(packedDouble2));
  loadPackedOrHoleyDouble(packedDouble2);
  assertTrue(__native_HasDoubleElements(packedDouble2));
  assertFalse(__native_HasHoleyElements(packedDouble2));
  assertFalse(__native_HasHoleyElements(makePackedDoubleArray()));

  // 4. PACKED_SMI_ELEMENTS -> PACKED_ELEMENTS
  function makeSmiForObjLoad() {
    return [10, 20];
  }
  __native_PrepareFunctionForOptimization(makeSmiForObjLoad);
  function loadSmiOrObject(a) {
    return a[0];
  }
  __native_PrepareFunctionForOptimization(loadSmiOrObject);

  let objArray = ['hello', 'world'];
  assertTrue(__native_HasObjectElements(objArray));
  assertTrue(__native_HasPackedElements(objArray));

  loadSmiOrObject(objArray);
  loadSmiOrObject(makeSmiForObjLoad());

  let smiArr = makeSmiForObjLoad();
  assertTrue(__native_HasSmiElements(smiArr));
  loadSmiOrObject(smiArr);
  assertTrue(__native_HasSmiElements(smiArr));
  assertTrue(__native_HasSmiElements(makeSmiForObjLoad()));
})();
