function doThrow() {
  throw "uha";
}

function f(x) {
  if (x == 42) throw doThrow();
  if (x == 43) throw "wow";
  return x == 0;
}

function g(x) {
  return f(x);
}

__native_PrepareFunctionForOptimization(g);
for (var i = 0; i < 5; i++) g(0);
__native_OptimizeFunctionOnNextCall(g);
assertEquals(true, g(0));

try {
  g(42);
} catch(e) {
  assertEquals("uha", e);
}

// Test inlining in a test context.
function h(x) {
  return f(x) ? "yes" : "no";
}

__native_PrepareFunctionForOptimization(h);
for (var i = 0; i < 5; i++) h(0);
__native_OptimizeFunctionOnNextCall(h);
assertEquals("yes", h(0));

try {
  h(43);
} catch(e) {
  assertEquals("wow", e);
}
