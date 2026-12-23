let a = 1;

function foo() {
  return a;
}

__native_PrepareFunctionForOptimization(foo);
assertEquals(1, foo());

__native_OptimizeFunctionOnNextCall(foo);
assertEquals(1, foo());
assertOptimized(foo);

// Tier up to Turbofan.
const topLevel = __native_GetFunctionForCurrentFrame();
__native_PrepareFunctionForOptimization(topLevel);

// Need a back edge for OSR to happen:
for (let i = 0; i < 3; ++i) {
  __native_OptimizeOsr();
}

// Change what `a` is. This is executed in Turbofan.
a = 2;

assertUnoptimized(foo);
assertEquals(2, foo());
