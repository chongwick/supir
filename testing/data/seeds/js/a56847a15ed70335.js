const ab = new ArrayBuffer(64);
new Uint8Array(ab);

const evil = { valueOf() { ab.transfer(); return 3; } };
assertThrows(() => new DataView(ab, 0, evil), TypeError);
