var fn = function fn(val) {
  if (val) return val;

  __native_OptimizeFunctionOnNextCall(fn);

  function run(val) {
    var res = fn(val + 1 << 1);

    return res;
  }

  return run(0);
};
;
__native_PrepareFunctionForOptimization(fn);
var res = fn();
assertEquals(res, 2);
