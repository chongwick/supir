function concat() {
  var a = " ";
  for (var i = 0; i < 100; i++) {
    a += a;
  }
  return a;
}

assertThrows(concat, RangeError);
