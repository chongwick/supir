const iterationCount = 10;

function test() {
  let trueValues = 0;
  let falseValues = 0;

  for (let i = 0; i < iterationCount; i++) {
    var c2 = Math.floor(Math.random() * 10) + 100;
    if (!!!(!!((c2 === 32) | (c2 === 34)) | (c2 === 92))) {
      trueValues++;
    } else {
      falseValues++;
    }
  }
  return [trueValues, falseValues];
}

__native_PrepareFunctionForOptimization(test);
assertEquals([iterationCount, 0], test());
__native_OptimizeFunctionOnNextCall(test);
assertEquals([iterationCount, 0], test());
