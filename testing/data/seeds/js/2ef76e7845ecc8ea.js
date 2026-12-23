function* emptyGen() {
}
__native_PrepareFunctionForOptimization(emptyGen);

function doForOf() {
  for (let obj of emptyGen()) { }
};
__native_PrepareFunctionForOptimization(doForOf);

function foo() {
  for (let zero = 0; true;) {
    doForOf();
    // This will throw:
    [].forEach(zero);
  }
}
__native_PrepareFunctionForOptimization(foo);

const topLevel = __native_GetFunctionForCurrentFrame();
__native_PrepareFunctionForOptimization(topLevel);

for (let i = 0; i < 5; i++) {
  try {
    foo();
  } catch (e) {}
  __native_OptimizeOsr();
}
