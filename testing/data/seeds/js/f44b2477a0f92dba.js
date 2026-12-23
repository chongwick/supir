var x = 11;
function foo() {
  return 42;
}
// Test passing null or undefined as receiver.
function g() { return foo.apply(null, x()++); }
__native_PrepareFunctionForOptimization(g);
__native_OptimizeFunctionOnNextCall(g);
assertThrows(g);
