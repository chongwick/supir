function f(x) {
  while (1) { s++; }
  while (x) { s++; }
}

assertThrows(function () { f(1); });
