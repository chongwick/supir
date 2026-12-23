let Array;

assert.sameValue(Array, undefined);
assert.sameValue(typeof this.Array, 'function');

// DO NOT USE propertyHelper API!
let descriptor = Object.getOwnPropertyDescriptor(this, 'Array');
assert.sameValue(descriptor.configurable, true);
assert.sameValue(descriptor.enumerable, false);
assert.sameValue(descriptor.writable, true);
