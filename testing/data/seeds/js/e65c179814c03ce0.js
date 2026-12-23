function f(x) {
  return x + 1;
}
for (let i = 0; i < 20; i++) {
  assertEquals(i + 1, f(i));
}

function g(o) {
  return o.p;
}
for (let i = 0; i < 10; i++) {
  assertEquals(i, g({p: i, ["a" + i]: i}));
}
