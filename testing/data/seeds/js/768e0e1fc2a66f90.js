function f() {
  return (42 + (0 == 1 ? 1 : 2));
}


function g(x) {
  return (x + (0 == 1 ? 1 : 2));
}


function h(x) {
  return ((x + 1) + (0 == 1 ? 1 : 2));
}

assertEquals(44, f());
assertEquals(45, g(43));
assertEquals(47, h(44));
