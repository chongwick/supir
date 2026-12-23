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

__native_CompileBaseline(accessArray);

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
