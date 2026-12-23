function f() {
  var a = new Array(84632);
  // Allocation folding will bail out trying to fold the elements alloc of
  // array "b."
  var b = new Array(84632);
  var c = new Array(84632);
  return [a, b, c];
};
__native_PrepareFunctionForOptimization(f);
f();
f();
__native_OptimizeFunctionOnNextCall(f);
for (var i = 0; i < 10; i++) {
  f();
}
