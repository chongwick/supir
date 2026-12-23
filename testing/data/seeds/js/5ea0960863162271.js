function RealCtor() {}

// One level deeper than kMaxBoundFunctionDepth. Built before RealCtor loses
// Function.prototype, which is where bind lives.
let bound_chain = RealCtor;
for (let i = 0; i < 6; ++i) bound_chain = bound_chain.bind(null);

// Without Function.prototype in the chain, @@hasInstance is not found, which is
// the reduction path that emits map checks.
Object.setPrototypeOf(RealCtor, null);
RealCtor.x = 1;

// Transition a sibling off RealCtor's map to make that map unstable, so the
// reduction emits a CheckMaps instead of taking a stable map dependency.
function DummyCtor() {}
Object.setPrototypeOf(DummyCtor, null);
DummyCtor.x = 1;
DummyCtor.y = 2;

function test(o) {
  return o instanceof bound_chain;
}

__native_PrepareFunctionForOptimization(test);
assertFalse(test({}));
assertTrue(test(new RealCtor()));
__native_OptimizeFunctionOnNextCall(test);
assertFalse(test({}));
assertTrue(test(new RealCtor()));
