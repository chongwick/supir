let str = "abcde";
Sandbox.markForCorruptionOnAccess(str, 'length');
Array.from(str);
