var a = new Array(0, 1, 2);
assertTrue(__native_HasSmiElements(a));
var b = new Array(0.5, 1.2, 2.3);
assertTrue(__native_HasDoubleElements(b));
var c = new Array(0.5, 1.2, new Object());
assertTrue(__native_HasObjectElements(c));
