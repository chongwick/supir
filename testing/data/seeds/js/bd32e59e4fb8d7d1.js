const topLevel = __native_GetFunctionForCurrentFrame();
__native_PrepareFunctionForOptimization(topLevel);

let limit = 1;
for (let i = limit; i >= limit; i += limit) {
  const stuff = i++;
  __native_OptimizeOsr();
  stuff.length;
  limit = limit && i;
  if (i > 805306367) break; // for terminating the loop if the test passes
}
