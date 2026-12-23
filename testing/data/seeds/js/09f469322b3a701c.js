const {
  getExtrasBindingObject,
  getContinuationPreservedEmbedderDataViaAPIForTesting,
} = d8;
const {
  getContinuationPreservedEmbedderData,
  setContinuationPreservedEmbedderData,
} = getExtrasBindingObject();

function testOpt(v) {
  setContinuationPreservedEmbedderData(v);
  return getContinuationPreservedEmbedderData();
}

const runTestOpt = (v) => {
  const data = testOpt(v);
  assertEquals(data, v);
  assertEquals(getContinuationPreservedEmbedderDataViaAPIForTesting(), v);
};

__native_PrepareFunctionForOptimization(testOpt);

runTestOpt(5);
runTestOpt(5.5);
runTestOpt({});

__native_OptimizeFunctionOnNextCall(testOpt);

runTestOpt(5);
runTestOpt(5.5);
runTestOpt({});

assertTrue(isTurboFanned(testOpt));
