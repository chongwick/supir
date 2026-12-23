var t2 = { prop_a: 1, prop_b: {}, prop_c: 1 };
function f() {
  return {
    prop_a: 1,
    prop_b: { prop_a: 1.1, prop_b: {}, prop_c: 1 },
    prop_c: {}
  };
}
for (let i = 0; i < 100; i++) {
  f();
}
__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
f();
