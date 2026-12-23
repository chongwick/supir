__native_SetAllocationTimeout(20, 0);
function f() {
  return [[1, 2, 3], [1.1, 1.2, 1.3], [[], [], []]];
};
__native_PrepareFunctionForOptimization(f);
f();
f();
f();
__native_OptimizeFunctionOnNextCall(f);
for (var i = 0; i < 50; i++) {
  f();
}
