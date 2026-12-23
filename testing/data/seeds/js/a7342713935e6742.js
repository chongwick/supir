function test(x) {
  let y = -9007199254740990;
  y++;
  return (0 + x) ** y;
}

const x = -1.0219695401608718e+308;
__native_PrepareFunctionForOptimization(test);
assertEquals(-0, test(x));
assertEquals(-0, test(x));
__native_OptimizeFunctionOnNextCall(test);
assertEquals(-0, test(x));
