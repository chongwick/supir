var s1 = 0x3fffffff;
assertEquals(0x7fffffff, (s1 << 1) + 1);

// The result of the shift is not a Smi.
var s2 = -1;
assertEquals(0xffffffff, (s2 >>> 0));
