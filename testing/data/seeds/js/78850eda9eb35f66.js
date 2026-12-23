function f(x, y) {
  if (x == 149999) gc();
  return x + y;
}

function g() {
  f.apply(this, arguments);
}

for (var i = 0; i < 150000; i++) {
  g(i);
}
