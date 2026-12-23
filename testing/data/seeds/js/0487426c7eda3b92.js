const ns = {};
for (let i = 0; i < 1150; i++) {
  ns['p_' + i] = i;
}
ns.val = 10;
ns.fn = x => x + 1;

assertFalse(__native_HasFastProperties(ns));
if (__native_IsDictPropertyConstTrackingEnabled()) {
  assertTrue(__native_HasOwnConstDataProperty(ns, 'val'));
  assertTrue(__native_HasOwnConstDataProperty(ns, 'fn'));
}

function readVal() {
  return ns.val;
}

function readFn() {
  return ns.fn;
}

__native_PrepareFunctionForOptimization(readVal);
__native_PrepareFunctionForOptimization(readFn);
const fn1 = ns.fn;
for (let i = 0; i < 20; i++) {
  assertEquals(10, readVal());
  assertEquals(fn1, readFn());
}

__native_OptimizeFunctionOnNextCall(readVal);
__native_OptimizeFunctionOnNextCall(readFn);
assertEquals(10, readVal());
assertEquals(fn1, readFn());
assertOptimized(readVal);
assertOptimized(readFn);

// Overwriting kConst properties must not deoptimize when
// --no-dict-property-const-folding is active.
const fn2 = x => x + 2;
ns.val = 20;
ns.fn = fn2;
assertEquals(20, readVal());
assertEquals(fn2, readFn());
assertOptimized(readVal);
assertOptimized(readFn);
