const topLevel = __native_GetFunctionForCurrentFrame();
__native_PrepareFunctionForOptimization(topLevel);

for (let i = 0; i < 5; i++) {
  for (let j = 0; j < 5; j++) {
    var a = j ** j;
  }
  for (let k = 0; k < 5; k++) {
    k.exports;
    __native_OptimizeOsr();
  }
}
