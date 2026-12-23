function f(a,b) {
  return (b < a) - (a < b);
}

assertEquals(0, f(0,0));
assertEquals(1, f(1,0));
assertEquals(-1, f(0,1));
