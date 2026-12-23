function* f() {
  yield function g() {
    try { test } catch (e) { gen.next(); return test }
  }
  const test = 10;
}

var gen = f();
var g = gen.next().value;
__native_PrepareFunctionForOptimization(g);
assertEquals(10, g());

gen = f();
g = gen.next().value;
assertEquals(10, g());

gen = f();
g = gen.next().value;
assertEquals(10, g());

gen = f();
g = gen.next().value;
__native_OptimizeMaglevOnNextCall(g);
assertEquals(10, g());
