class C0 {
}
function f1(a2) {
  try { v3 = a2.bar(); } catch (e) {}
}
__native_PrepareFunctionForOptimization(f1);
f1(Object);
const v6 = {};
f1(Object.defineProperty(v6, "bar", { get: C0 }));
const v11 = __native_OptimizeMaglevOnNextCall(f1);
f1();
