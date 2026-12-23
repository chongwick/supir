function g() {
  throw 0;
}

function f() {
  g();
  while (1) {}
}

assertThrows(function () { f(); });
