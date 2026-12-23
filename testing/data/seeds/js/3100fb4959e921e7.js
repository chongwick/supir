function makeArray() { return [1, 2, 3]; }
function makeArgs() { return arguments; }
function makeRest(...r) { return r; }
__native_DisableEagerInlining(makeArray);
__native_DisableEagerInlining(makeArgs);
__native_DisableEagerInlining(makeRest);

function mutate(a) {
  a[0] = 42;
  a[1] = 'x';
}
__native_NeverOptimizeFunction(mutate);

function join3(a, b, c) { return a + '|' + b + '|' + c; }
__native_NeverOptimizeFunction(join3);

function callSpread(arr) { return join3(...arr); }
function callApply(arr) { return join3.apply(undefined, arr); }
__native_DisableEagerInlining(callSpread);
__native_DisableEagerInlining(callApply);

function testArraySpread() {
  let x = makeArray();
  mutate(x);
  return callSpread(x);
}
function testArgsApply() {
  let x = makeArgs(1, 2, 3);
  mutate(x);
  return callApply(x);
}
function testRestSpread() {
  let x = makeRest(1, 2, 3);
  mutate(x);
  return callSpread(x);
}
function testRestElementStore() {
  let x = makeRest(1, 2, 3);
  x[2] = 7;
  return callSpread(x);
}
function testRestTruncateLength() {
  let x = makeRest(1, 2, 3);
  x.length = 1;
  return callSpread(x);
}
function testRestPushShift() {
  let x = makeRest(1, 2, 3);
  x.push(9);
  x.shift();
  return callApply(x);
}

for (const fn of [
  testArraySpread,
  testArgsApply,
  testRestSpread,
  testRestElementStore,
  testRestTruncateLength,
  testRestPushShift,
]) {
  __native_PrepareFunctionForOptimization(makeArray);
  __native_PrepareFunctionForOptimization(makeArgs);
  __native_PrepareFunctionForOptimization(makeRest);
  __native_PrepareFunctionForOptimization(callSpread);
  __native_PrepareFunctionForOptimization(callApply);
  __native_PrepareFunctionForOptimization(fn);
  const expected = fn();
  assertEquals(expected, fn());
  __native_OptimizeFunctionOnNextCall(fn);
  assertEquals(expected, fn());
  assertEquals(expected, fn());
}
