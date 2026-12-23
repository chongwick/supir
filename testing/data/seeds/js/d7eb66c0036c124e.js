x = Object.prototype;
x.foo = 3;
x.bar = 4;
delete x.foo;
x.foo = 5;

function f() {
  return foo;
};
__native_PrepareFunctionForOptimization(f);
for (i = 0; i < 5; ++i) {
  assertEquals(5, f());
}
__native_OptimizeFunctionOnNextCall(f);
assertEquals(5, f());

// Test calls on functions defined in the prototype of the global object.
x.gee = function() {
  return 42;
};
function g() {
  return gee();
};
__native_PrepareFunctionForOptimization(g);
for (i = 0; i < 5; ++i) {
  assertEquals(42, g());
}
__native_OptimizeFunctionOnNextCall(g);
assertEquals(42, g());
