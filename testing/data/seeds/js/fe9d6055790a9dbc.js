([].values()).foo = 1;
const smi_obj = {p: 42};

function nop() {}
__native_NeverOptimizeFunction(nop);

// Test early abort right after MaglevSubGraphBuilder::BeginLoop in
// Array.prototype.sort.
(function testSort() {
  const sort = Array.prototype.sort;
  function cmp(a, b) {
    return a - b;
  }
  function inner(iter, arr, skip) {
    if (skip) return 0;
    let v = iter.p;
    return sort.call(arr, cmp);
  }
  function test(arr, skip) {
    let iter = arr.values();
    nop();
    let elem = arr[0];
    return inner(iter, arr, skip);
  }

  __native_PrepareFunctionForOptimization(cmp);
  __native_PrepareFunctionForOptimization(inner);
  __native_PrepareFunctionForOptimization(test);
  for (let i = 0; i < 10; ++i) {
    inner(smi_obj, [2, 1], false);
    test([2, 1], true);
  }
  __native_OptimizeMaglevOnNextCall(test);
  assertEquals(0, test([2, 1], true));
  assertEquals([1, 2], test([2, 1], false));
})();

// Test the same early abort in Array.prototype.forEach
// (TryReduceArrayIteratingBuiltin).
(function testForEach() {
  const forEach = Array.prototype.forEach;
  let sum = 0;
  function cb(x) {
    sum += x;
  }
  function inner(iter, arr, skip) {
    if (skip) return 0;
    let v = iter.p;
    return forEach.call(arr, cb);
  }
  function test(arr, skip) {
    let iter = arr.values();
    nop();
    let elem = arr[0];
    return inner(iter, arr, skip);
  }

  __native_PrepareFunctionForOptimization(cb);
  __native_PrepareFunctionForOptimization(inner);
  __native_PrepareFunctionForOptimization(test);
  for (let i = 0; i < 10; ++i) {
    inner(smi_obj, [2, 1], false);
    test([2, 1], true);
  }
  sum = 0;
  __native_OptimizeMaglevOnNextCall(test);
  assertEquals(0, test([2, 1], true));
  assertEquals(undefined, test([2, 1], false));
  assertEquals(3, sum);
})();
