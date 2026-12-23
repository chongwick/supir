function testNoEscapeAnalysisDeoptFrame(doDeopt) {
  const o = {x: 7};
  if (doDeopt) {
    __native_DeoptimizeNow();
    return o.x + doDeopt;
  }
  return 7;
}

__native_PrepareFunctionForOptimization(testNoEscapeAnalysisDeoptFrame);
assertEquals(7, testNoEscapeAnalysisDeoptFrame(0));
assertEquals(7, testNoEscapeAnalysisDeoptFrame(0));
__native_OptimizeFunctionOnNextCall(testNoEscapeAnalysisDeoptFrame);
assertEquals(7, testNoEscapeAnalysisDeoptFrame(0));
assertEquals(8, testNoEscapeAnalysisDeoptFrame(1));
