function* f() {
  x.__defineGetter__();
  var x = 0;
  for (let y of iterable) {
    yield y;
  }
}

f();
