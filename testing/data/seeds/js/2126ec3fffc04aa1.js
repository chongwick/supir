let arr = new Array(200).fill(1);
let elements = Sandbox.dereferenceTaggedPointerField(arr, 'elements');
const kFixedArrayObjectsOffset = Sandbox.getFieldOffset(
    Sandbox.getInstanceTypeIdFor('FIXED_ARRAY_TYPE'), 'objects');
// Watch the unused tail slot after popping one element so that falling back to
// MoveElements during arr.shift() does not read and corrupt the watched slot.
arr.pop();
Sandbox.markForCorruptionOnAccess(elements, kFixedArrayObjectsOffset + 199 * 4);
arr.shift();
Sandbox.markForCorruptionOnAccess({a: 1}, 'map');
