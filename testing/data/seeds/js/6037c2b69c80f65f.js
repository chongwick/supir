const topLevel = __native_GetFunctionForCurrentFrame();
__native_PrepareFunctionForOptimization(topLevel);

let v1 = 1;
let i = 0;
for (let v2 = v1; v2 >= v1; v2 += v1) {
  const __v_43 = v2++;
  __v_43?.["foo"];
  __native_OptimizeOsr();
  v1 = v1 && v2;
  if (++i > 1000) break;
}
