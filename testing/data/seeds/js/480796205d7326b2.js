const topLevel = __native_GetFunctionForCurrentFrame();
__native_PrepareFunctionForOptimization(topLevel);

let i = 1;
for (let j = i; j >= i; j += i) {
  const __v_6 = j++;
  __native_OptimizeOsr();
  if (__v_6 === null) ;
  i = i && j;
  if (j > 900000000) break;
}
