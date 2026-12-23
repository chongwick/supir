eval(`
var f = (
  a = function in_arrowhead_args() {
    return function inner() {
      b = 42;
    };
  },
  b = 1,
) => {
  assertEquals(1, b);
  a()();
  assertEquals(42, b);
};
f();
`);
