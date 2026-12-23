function testPostEaCyclicVirtualObjectFrameRelease(a, b, other, deopt) {
  const ai = a | 0;
  const bi = b | 0;

  const o1 = {next: null, val: ai};
  const o2 = {next: o1, val: bi};
  __native_AssertEscapeAnalysisElided(o1);
  __native_AssertEscapeAnalysisElided(o2);
  o1.next = o2;

  const firstSum = o1.val + o2.val;
  other.val = 0;
  const secondSum = o1.val + o2.val;
  if (deopt) {
    return o1.next.next;
  }
  return firstSum + secondSum;
}

const scratchOther = {val: 0};
__native_PrepareFunctionForOptimization(testPostEaCyclicVirtualObjectFrameRelease);
assertEquals(
    10, testPostEaCyclicVirtualObjectFrameRelease(2, 3, scratchOther, false));
assertEquals(
    14, testPostEaCyclicVirtualObjectFrameRelease(3, 4, scratchOther, false));
__native_OptimizeFunctionOnNextCall(testPostEaCyclicVirtualObjectFrameRelease);
assertEquals(
    18, testPostEaCyclicVirtualObjectFrameRelease(4, 5, scratchOther, false));
assertOptimized(testPostEaCyclicVirtualObjectFrameRelease);

const materialized =
    testPostEaCyclicVirtualObjectFrameRelease(4, 5, scratchOther, true);
assertSame(materialized, materialized.next.next);
assertEquals(4, materialized.val);

// 2. Shared parent DeoptFrames across inlined calls where elided outer/inner
// allocations are updated by DeoptFrameUpdater and unwrapped in PostHocPhase.
function readNested(outer, scale, deopt) {
  const scaled = (outer.inner.x | 0) * (scale | 0);
  if (deopt) {
    return outer.inner.x + 100;
  }
  return scaled;
}

function testInlinedParentFrameSnapshotUpdate(x, scale, deopt) {
  const inner = {x: x};
  const outer = {inner: inner};
  __native_AssertEscapeAnalysisElided(inner);
  __native_AssertEscapeAnalysisElided(outer);
  const first = readNested(outer, scale, deopt);
  outer.inner.x = (x | 0) + 1;
  return first + outer.inner.x;
}

__native_PrepareFunctionForOptimization(readNested);
__native_PrepareFunctionForOptimization(testInlinedParentFrameSnapshotUpdate);
assertEquals(10, testInlinedParentFrameSnapshotUpdate(3, 2, false));
assertEquals(13, testInlinedParentFrameSnapshotUpdate(4, 2, false));
__native_OptimizeFunctionOnNextCall(testInlinedParentFrameSnapshotUpdate);
assertEquals(16, testInlinedParentFrameSnapshotUpdate(5, 2, false));
assertOptimized(testInlinedParentFrameSnapshotUpdate);
assertEquals(111, testInlinedParentFrameSnapshotUpdate(5, 2, true));

// 3. Elided rest/arguments allocation must not retain a deopt use on
// ArgumentsElements, allowing DeadNodeSweepingPhase to remove it cleanly.
function testElidedRestArgumentsElementsSwept(x, deopt, ...rest) {
  __native_AssertEscapeAnalysisElided(rest);
  const sum = (x | 0) + 1;
  if (deopt) {
    return rest.length + sum;
  }
  return sum;
}

__native_PrepareFunctionForOptimization(testElidedRestArgumentsElementsSwept);
assertEquals(11, testElidedRestArgumentsElementsSwept(10, false, 'a', 'b'));
assertEquals(
    11, testElidedRestArgumentsElementsSwept(10, false, 'a', 'b', 'c'));
__native_OptimizeFunctionOnNextCall(testElidedRestArgumentsElementsSwept);
assertEquals(11, testElidedRestArgumentsElementsSwept(10, false, 'a'));
assertOptimized(testElidedRestArgumentsElementsSwept);
assertEquals(13, testElidedRestArgumentsElementsSwept(10, true, 'a', 'b'));

// 4. Loop peeling with zero inlineable calls (`MaglevInliner::Run` early
// return) where the loop body emits a conversion on a loop-invariant value
// captured by a post-loop deopt frame (`IsCloneable` unwraps downstream deopt
// frames via non-const `ForEachInput` so frames don't hold body conversions).
function testLoopPeelerUnwrapsDownstreamDeoptFrames(arr, x, y) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = (sum + (x | 0) + arr[i]) | 0;
  }
  return sum + y;
}

__native_PrepareFunctionForOptimization(testLoopPeelerUnwrapsDownstreamDeoptFrames);
assertEquals(16, testLoopPeelerUnwrapsDownstreamDeoptFrames([1, 2, 3], 3, 1));
assertEquals(22, testLoopPeelerUnwrapsDownstreamDeoptFrames([2, 3, 4], 4, 1));
__native_OptimizeFunctionOnNextCall(testLoopPeelerUnwrapsDownstreamDeoptFrames);
assertEquals(28, testLoopPeelerUnwrapsDownstreamDeoptFrames([3, 4, 5], 5, 1));
assertEquals(
    15.5, testLoopPeelerUnwrapsDownstreamDeoptFrames([1, 2, 3], 3, 0.5));
