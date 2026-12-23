function f() {
  var C = class {};
  for (var i = 0; i < 4; ++i) {
    if (i == 2) __native_OptimizeOsr();
    C.prototype.foo = 42;
  }
}
__native_PrepareFunctionForOptimization(f);
f();
