for (let i = 0; i < 1600; i++) eval("({k" + i + ": 1})");
function g() {
  return 42;
}
let o = {zz: g()};
assertEquals(42, o.zz);
