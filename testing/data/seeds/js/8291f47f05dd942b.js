function g() {
  return 42;
}
__native_NeverOptimizeFunction(g);

const params = Array.from({length: 8500}, (_, i) => 'p' + i).join(',');
const hs = [];
for (let i = 7; i >= 0; i--) {
  const callee = i === 7 ? g : hs[0];
  const fn = new Function(
      'callee', `return function h${i}(${params}) { return callee(); }`)(
      callee);
  hs.unshift(fn);
}

for (const fn of hs) {
  __native_PrepareFunctionForOptimization(fn);
}

const h0 = hs[0];
assertEquals(42, h0());
assertEquals(42, h0());

__native_OptimizeFunctionOnNextCall(h0);
assertEquals(42, h0());
assertUnoptimized(h0);

// TurboFan aborted with kTurbofanCodeGenerationFailed, so future TurboFan
// optimization must be disabled.
__native_OptimizeFunctionOnNextCall(h0);
assertEquals(
    0, __native_GetOptimizationStatus(h0) & V8OptimizationStatus.kMarkedForOptimization);
