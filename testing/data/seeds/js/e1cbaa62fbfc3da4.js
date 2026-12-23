function thrower(flag) {
  if (flag) return {x: 0};
  throw 1;
}
__native_PrepareFunctionForOptimization(thrower);
__native_DisableEagerInlining(thrower);

function idPhi(x, c) {
  return c ? x : thrower(false);
}
__native_PrepareFunctionForOptimization(idPhi);
__native_DisableEagerInlining(idPhi);

function getIdPhi() {
  return idPhi;
}
__native_PrepareFunctionForOptimization(getIdPhi);
__native_DisableEagerInlining(getIdPhi);

function f(state, pre, trigger, alt, c) {
  let held;
  // No loop-header phis: loop state lives on `state`.
  for (;;) {
    __native_AssertPeeled();
    const g = alt === null ? getIdPhi() : alt;
    held = g(pre, c);
    if (state.stop === 1) break;
    state.i++;
    if (state.i > 2) break;
  }
  if (trigger) return held.x;
}

function outer(state, pre, trigger, c) {
  state.stop = 1;
  return f(state, pre, trigger, null, c);
}

__native_PrepareFunctionForOptimization(f);
__native_PrepareFunctionForOptimization(outer);

const pre = {x: 10};
thrower(true);
idPhi(pre, true);
assertThrows(() => idPhi(pre, false));
getIdPhi();

for (const alt of [x => x, x => x, x => x, x => x, x => x]) {
  f({i: 0, stop: 0}, pre, false, alt, true);
}
f({i: 0, stop: 1}, pre, false, x => x, true);
outer({i: 0, stop: 1}, pre, false, true);

__native_OptimizeFunctionOnNextCall(outer);
assertEquals(undefined, outer({i: 0, stop: 1}, pre, false, true));
assertEquals(10, outer({i: 0, stop: 1}, pre, true, true));
