function empty() {}
__native_PrepareFunctionForOptimization(empty);
function f0(a1, p) {
  if (p) {
    a1 == "stuff";
    empty(12345 == !4);
  }
}
__native_PrepareFunctionForOptimization(f0);
f0("a", true);
function f13(p) {
  f0(12345, p);
}
__native_PrepareFunctionForOptimization(f13);
f13(false);
__native_OptimizeMaglevOnNextCall(f13);
f13(false);
