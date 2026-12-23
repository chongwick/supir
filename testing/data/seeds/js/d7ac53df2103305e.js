a = [1,2,3];
a.length = 1;
assertFalse(__native_HasHoleyElements(a));
assertTrue(__native_HasSmiElements(a));
