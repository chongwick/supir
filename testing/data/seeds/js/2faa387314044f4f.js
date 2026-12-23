function f() {
  return function g() {
    return function h() {}
  }
}

var h = f()();

// Make sure code has been flushed.
for (var i of Array(10)) gc();

f()();
