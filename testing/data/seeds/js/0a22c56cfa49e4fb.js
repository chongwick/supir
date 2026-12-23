const other = { p: {} };

function foo(x) {
  let o = other;
  o.p = foo;
  function make() {
    return { a: x, p: x, c: x, d: x };
  }
  o = make();
  o.p = 2.5;
  return o.a + o.p;
}

__native_PrepareFunctionForOptimization(foo);
for (let i = 0; i < 20; i++) {
  assertEquals(i + 3, foo(i + 0.5));
}
__native_OptimizeFunctionOnNextCall(foo);
assertEquals(6, foo(3.5));
