function f(o) {
  var x = 1.5;
  var y = 2.5;
  for (var i = 1; i < 3; i += 1) {
    __native_SetAllocationTimeout(1, 0, false);
    o.val = x + y + i;
    __native_SetAllocationTimeout(-1, -1, true);
  }
  return o;
}

var o = { val: 0 };
f(o);
