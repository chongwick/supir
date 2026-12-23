const iterable = {
  [Symbol.iterator]: function() {
    return {next: -1073741825};
  }
};

function* testGenerator() {
  for (const item of iterable) {
    // This will throw a TypeError because .next is not a function.
    print(42);
  }
}

__native_PrepareFunctionForOptimization(testGenerator);
assertThrows(() => {
  testGenerator().next();
}, TypeError);
assertThrows(() => {
  testGenerator().next();
}, TypeError);
__native_OptimizeMaglevOnNextCall(testGenerator);
assertThrows(() => {
  testGenerator().next();
}, TypeError);
