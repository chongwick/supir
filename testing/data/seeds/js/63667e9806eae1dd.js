function g() {
  __native_DeoptimizeFunction(f);
  throw 42;
}
__native_NeverOptimizeFunction(g);

function f() {
  var a = 1;
  try {
    g();
  } catch (e) {
    return e + a;
  }
}

__native_PrepareFunctionForOptimization(f);
assertEquals(f(), 43);
assertEquals(f(), 43);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(f(), 43);
