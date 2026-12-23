function f1(x) {
  while (x > 0) {
    x--;
  }
  return x;
}

assertEquals(0, f1(1));
assertEquals(0, f1(200000));

function f2(x) {
  var sum = 1;
  while (x > 0) {
    x--;
    sum++;
  }
  return sum;
}

assertEquals(2, f2(1));
assertEquals(200001, f2(200000));
