const topLevel = __native_GetFunctionForCurrentFrame();
__native_PrepareFunctionForOptimization(topLevel);

[1,2,3].reduceRight(() => { __native_OptimizeOsr(1); });
