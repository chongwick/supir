const kHeap0 = new Float64Array([0])[0];
const re = /a+/g;

function f(initX, n, doExec, osr) {
  let x = initX;
  let r = re;
  for (let outer = 0; outer < 2; outer++) {
    if (osr && outer === 1) __native_OptimizeOsr();
  }
  let w = 0;
  for (let i = 0; ; i++) {
    r.lastIndex = x;
    if (i >= n) break;
    w ^= x;
    x = i === 0 ? (x ^ 2) : (x ^ 3);
  }
  if (doExec) return r.exec("aaa");
  return w ^ x;
}

__native_PrepareFunctionForOptimization(f);
f(0x40000000, 0, false, false);
f(0, 2, true, false);
assertEquals(["aaa"], f(kHeap0, 0, true, true));

function helper() {}
function getHelper(k) {
  let s = k + 1;
  s = s + 2;
  s = s + 3;
  s = s + 4;
  s = s + 5;
  s = s + 6;
  return helper;
}

// Same OSR pattern, with non-eager inlining returning a constant function so
// MaglevInliner::RunOptimizer runs before LoopPeelerPhase.
function fWithInliner(initX, n, doExec, osr) {
  let x = initX;
  let r = re;
  for (let outer = 0; outer < 2; outer++) {
    if (osr && outer === 1) __native_OptimizeOsr();
  }
  getHelper(n)();
  let w = 0;
  for (let i = 0; ; i++) {
    r.lastIndex = x;
    if (i >= n) break;
    w ^= x;
    x = i === 0 ? (x ^ 2) : (x ^ 3);
  }
  if (doExec) return r.exec("aaa");
  return w ^ x;
}

__native_PrepareFunctionForOptimization(helper);
__native_PrepareFunctionForOptimization(getHelper);
__native_PrepareFunctionForOptimization(fWithInliner);
fWithInliner(0x40000000, 0, false, false);
fWithInliner(0, 2, true, false);
assertEquals(["aaa"], fWithInliner(kHeap0, 0, true, true));
