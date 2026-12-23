function f() {
  C = class {};
  for (var i = 0; i < 5; ++i) {
    gc();
    if (i == 2) __native_OptimizeOsr();
    C.prototype.foo = i + 9000000000000000;
  }
}
__native_PrepareFunctionForOptimization(f);
f();
