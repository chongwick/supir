function Box() {}
function clobber() {}
__native_NeverOptimizeFunction(clobber);

function readA(o) {
  return o.a;
}
__native_PrepareFunctionForOptimization(readA);
for (let i = 0; i < 5; i++) {
  readA({a: {}, ['p' + i]: i});
}

const expected = {};
const target = new Box();

function storeAndRead(o, run) {
  if (!run) return;
  o.a = expected;
  clobber();
  return readA(o);
}
function trigger(run) {
  return storeAndRead(target, run);
}

__native_PrepareFunctionForOptimization(storeAndRead);
__native_PrepareFunctionForOptimization(trigger);
storeAndRead(new Box(), true);
trigger(false);
__native_OptimizeFunctionOnNextCall(trigger);
assertSame(expected, trigger(true));
