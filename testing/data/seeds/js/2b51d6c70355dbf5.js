const manyAs = 'A'.repeat(0x10000);
const manyas = manyAs.toLowerCase();
const re = RegExp('^(?:' + manyas + '|' + manyAs + '|' + manyAs + ')$', 'i');

// Shouldn't crash with a stack overflow.
assertThrows(() => manyas.replace(re, manyAs));
