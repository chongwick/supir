const kHeap0 = new Float64Array([0])[0];
const re = /a+/g;
const holder = { h: "s" };
holder.h = {};

function f(n, doExec) {
  let x = n | 0x40000000;
  let w = 0;
  for (let i = 0; ; i++) {
    re.lastIndex = x;
    if (i >= n) break;
    w ^= x;
    x = i === 0 ? (holder.h = x ^ 2) : kHeap0;
  }
  if (doExec) return re.exec("aaa");
  return w ^ x;
}

__native_PrepareFunctionForOptimization(f);
f(0, false);
f(2, true);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(["aaa"], f(2, true));
