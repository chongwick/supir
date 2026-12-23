function HasPackedSmiElements(xs) {
  return __native_HasFastPackedElements(xs) && __native_HasSmiElements(xs);
}

function HasPackedDoubleElements(xs) {
  return __native_HasFastPackedElements(xs) && __native_HasDoubleElements(xs);
}

function HasPackedObjectElements(xs) {
  return __native_HasFastPackedElements(xs) && __native_HasObjectElements(xs);
}

function HasHoleySmiElements(xs) {
  return __native_HasHoleyElements(xs) && __native_HasSmiElements(xs);
}

function HasHoleyDoubleElements(xs) {
  return __native_HasHoleyElements(xs) && __native_HasDoubleElements(xs);
}

function HasHoleyObjectElements(xs) {
  return __native_HasHoleyElements(xs) && __native_HasObjectElements(xs);
}

function MakeArrayDictionaryMode(array, elementCreationCallback) {
  // Add elements into the array until it turns dictionary mode.
  let i = 0;
  while (!__native_HasDictionaryElements(array)) {
    array[i] = elementCreationCallback();
    i += 100;
  }
}
