function makeIter(a, bail) {
  if (bail) throw 0;
  a.x;
  return a.values();
}

__native_PrepareFunctionForOptimization(makeIter);
let warmArr = [2, 4];
warmArr.x = 42;
makeIter(warmArr, false);
try { makeIter(2, true); } catch (e) {}

async function trigger(doBreak, bail, n) {
  let x = 2;
  let savedIter;
  for (let j = 0; ; j++) {
    for (let k = 0; k < 0; k++) {}
    if (doBreak) {
      savedIter = makeIter(x, bail);
      break;
    }
    if (j >= n) return 42;
    x = 2;
  }
  return await savedIter;
}

__native_PrepareFunctionForOptimization(trigger);
trigger(false, false, 1);
trigger(true, true, 0).catch(() => {});
__native_OptimizeFunctionOnNextCall(trigger);
assertPromiseResult(trigger(false, false, 1), v => assertEquals(42, v));
assertPromiseResult(
    trigger(true, true, 0), () => assertUnreachable(), e => assertEquals(0, e));
