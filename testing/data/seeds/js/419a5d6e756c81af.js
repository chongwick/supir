function* testGenerator(root) {
  let keys = Object.getOwnPropertyNames(root);
  for (let key of keys) {
    yield root[key];
  }
}

__native_PrepareFunctionForOptimization(testGenerator);
for (let x of testGenerator(this)) {}
__native_OptimizeFunctionOnNextCall(testGenerator);
for (let x of testGenerator(this)) {}
