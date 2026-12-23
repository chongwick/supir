function ar() {
  var r = undefined;
  var f = 1;
  while (f--) {
    r = (typeof r === 'undefined') ? 0.1 : r;
  };
  return (r - r);
}

__native_PrepareFunctionForOptimization(ar);
assertEquals(0, ar());
assertEquals(0, ar());
__native_OptimizeFunctionOnNextCall(ar);
assertEquals(0, ar());

function ar2() {
  var r = undefined;
  var f = 1;
  while (f--) {
    r = r === undefined ? 0.1 : r;
  };
  return (r - r);
}

__native_PrepareFunctionForOptimization(ar2);
assertEquals(0, ar2());
assertEquals(0, ar2());
__native_OptimizeFunctionOnNextCall(ar2);
assertEquals(0, ar2());
