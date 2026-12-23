var a = [0, 1, 2, 3, 4, 5];
assertTrue(__native_HasSmiElements(a));
a.length = (1 << 30);
assertFalse(__native_HasSmiElements(a));
