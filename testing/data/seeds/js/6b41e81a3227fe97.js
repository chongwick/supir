function f(o) {
  var x = 1.5;
  var y = 2.5;
  for (var i = 1; i < 10000; i+=2) o.val = x + y + i;
  return o;
}

var o = { val: 0 };
for (var i = 0; i < 10; i++) f(o);
