function id(x) { return x; }
__native_PrepareFunctionForOptimization(id);
__native_DisableEagerInlining(id);

function getFn() { return id; }
__native_PrepareFunctionForOptimization(getFn);
__native_DisableEagerInlining(getFn);

function inner(k, zk, flag, arr) {
  let obj = {};
  let i = id(k);
  let z = id(zk);
  getFn();
  let idx = (i > 5 ? "a" : i - 1 - z) | 0;
  if (flag) arr[idx] = 0;
}
__native_PrepareFunctionForOptimization(inner);

function outer(flag, arr) {
  inner(0, 0, flag, arr);
}

__native_PrepareFunctionForOptimization(outer);
outer(false, [1]);
inner(1, 0.5, true, [1]);

__native_OptimizeFunctionOnNextCall(outer);
outer(false, [1]);
assertOptimized(outer);
