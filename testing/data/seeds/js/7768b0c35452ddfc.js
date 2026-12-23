let r = ([2.1]).slice(3);
Math.sumPrecise(r);

const v0 = [4294967296];
v0[0] = v0;
__native_SetAllocationTimeout(-1, 1);
assertThrows(() => Math.sumPrecise(v0), TypeError);
