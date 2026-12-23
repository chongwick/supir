function f1() {}
function f2() {}

var o1 = [];
o1.a = 0;
o1.f = f1;
__native_HeapObjectVerify(o1);

var o2 = [];
o2.a = 4.2;
o2.f = f2;
__native_HeapObjectVerify(o2);

o1.a;
__native_HeapObjectVerify(o1);
__native_HeapObjectVerify(o2);
