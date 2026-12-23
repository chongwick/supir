function trigger(obj) {
  return obj.a;
}
const obj = {a: 1.1};
__native_PrepareFunctionForOptimization(trigger);
trigger(obj);
__native_OptimizeFunctionOnNextCall(trigger);
trigger(obj);

// Target the double field access.
Sandbox.markForCorruptionOnAccess(obj, 12);

for (let i = 0; i < 100; ++i) {
  trigger(obj);
}
