function g() {
  return 100;
}

function getter() {
  // Test that we can deopt during the CallRuntimeForPair call to LoadLookupSlot
  __native_DeoptimizeFunction(f);
  return g;
}

Object.defineProperty(this, "eval", {get: getter });

function f() {
  return eval("200");
}

__native_PrepareFunctionForOptimization(f);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(100, f());
