const u32 = new Uint32Array([0xfffffffe]);

// ~u32[0] is int32 +1, but the register holds 0xffffffff_00000001.
function mod5() { return (~u32[0] % 5) | 0; }
function div5() { return (~u32[0] / 5) | 0; }

assertEquals(1, ~u32[0]);
assertEquals(1, mod5());
assertEquals(0, div5());

__native_PrepareFunctionForOptimization(mod5);
__native_PrepareFunctionForOptimization(div5);
mod5();
div5();
__native_OptimizeFunctionOnNextCall(mod5);
__native_OptimizeFunctionOnNextCall(div5);

// Constant signed % and / are strength-reduced to Int32MulHigh.
assertEquals(1, mod5());
assertEquals(0, div5());
assertOptimized(mod5);
assertOptimized(div5);
