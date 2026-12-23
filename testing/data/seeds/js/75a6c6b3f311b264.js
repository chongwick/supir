let str = 'abcde';
Sandbox.markForCorruptionOnAccess(str, 'length');
Object.getOwnPropertyDescriptor(str, 0);
