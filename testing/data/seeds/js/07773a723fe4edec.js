function* f() {
  yield function g() { return "" + test + (gen.next(), test) };
  var test = 10;
}

var gen = f();
var g = gen.next().value;
__native_PrepareFunctionForOptimization(g);
assertEquals("undefined10", g());

gen = f();
g = gen.next().value;
assertEquals("undefined10", g());

gen = f();
g = gen.next().value;
assertEquals("undefined10", g());

gen = f();
g = gen.next().value;
__native_OptimizeMaglevOnNextCall(g);
assertEquals("undefined10", g());
