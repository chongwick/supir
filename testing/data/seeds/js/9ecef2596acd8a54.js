function f() {
  var x = 42;
  while (true) {
    const y = x;
    if (--x == 0) return y;
  }
}

function g() {
  const x = 42;
  return x;
}

__native_PrepareFunctionForOptimization(f);
for (var i = 0; i < 5; i++) {
  f();
}
__native_OptimizeFunctionOnNextCall(f);

assertEquals(1, f());

__native_PrepareFunctionForOptimization(g);
for (var i = 0; i < 5; i++) {
  g();
}
__native_OptimizeFunctionOnNextCall(g);

assertEquals(42, g());


function h(a, b) {
  var r = a + b;
  const X = 42;
  return r + X;
}

__native_PrepareFunctionForOptimization(h);

for (var i = 0; i < 5; i++) h(1,2);

__native_OptimizeFunctionOnNextCall(h);

assertEquals(45, h(1,2));
assertEquals("foo742", h("foo", 7));
