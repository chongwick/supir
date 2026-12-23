async function* gen([[notIterable]] = [null]) {}
__native_PrepareFunctionForOptimization(gen);
assertThrows(() => gen(), TypeError);
assertThrows(() => gen(), TypeError);
__native_OptimizeFunctionOnNextCall(gen);
assertThrows(() => gen(), TypeError);
