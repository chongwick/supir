glo = 0;

function write_glo(x) { glo = x }

__native_PrepareFunctionForOptimization(write_glo);
write_glo(1);
assertEquals(1, glo);

// At this point, glo has cell type ConstantType.

__native_OptimizeFunctionOnNextCall(write_glo);
write_glo(0);
assertEquals(0, glo);
assertOptimized(write_glo);

Object.freeze(this);
assertUnoptimized(write_glo);
write_glo(1);
assertEquals(0, glo);
