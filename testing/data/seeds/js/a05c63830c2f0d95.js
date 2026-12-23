a = [1.1,2.2,3.3];
a.length = 1;
delete a[1];

assertTrue(__native_HasDoubleElements(a));
assertFalse(__native_HasHoleyElements(a));

delete a[0];

assertTrue(__native_HasDoubleElements(a));
assertTrue(__native_HasHoleyElements(a));
