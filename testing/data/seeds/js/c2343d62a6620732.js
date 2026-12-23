function captureFrames() {
  Error.prepareStackTrace = (e, frames) =>
      frames.map(f => [f.getFunctionName(), f.isConstructor()]);
  const frames = new Error().stack;
  Error.prepareStackTrace = undefined;
  return frames;
}
__native_NeverOptimizeFunction(captureFrames);

(function TestConstructorCapturesStack() {
  function C(capture) {
    if (capture) {
      this.stack = new Error().stack;
      this.frames = captureFrames();
    }
  }

  function constructC(capture) {
    return new C(capture);
  }

  __native_NeverOptimizeFunction(C);
  if (__native_IsSparkplugEnabled()) __native_CompileBaseline(C);
  __native_PrepareFunctionForOptimization(constructC);
  constructC(false);
  __native_OptimizeMaglevOnNextCall(constructC);

  const res = constructC(true);
  assertMatches(/at new C/, res.stack);
  assertEquals(['captureFrames', false], res.frames[0]);
  assertEquals(['C', true], res.frames[1]);
  assertEquals(['constructC', false], res.frames[2]);
})();

(function TestConstructorCallsCapturingFunction() {
  function D() {
    return captureFrames();
  }

  function C(capture) {
    if (capture) this.frames = D();
  }

  function constructC(capture) {
    return new C(capture);
  }

  __native_NeverOptimizeFunction(D);
  __native_NeverOptimizeFunction(C);
  if (__native_IsSparkplugEnabled()) {
    __native_CompileBaseline(D);
    __native_CompileBaseline(C);
  }
  __native_PrepareFunctionForOptimization(constructC);
  constructC(false);
  __native_OptimizeMaglevOnNextCall(constructC);

  const res = constructC(true);
  assertEquals(['captureFrames', false], res.frames[0]);
  assertEquals(['D', false], res.frames[1]);
  assertEquals(['C', true], res.frames[2]);
  assertEquals(['constructC', false], res.frames[3]);
})();
