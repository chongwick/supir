var test = function() {
  var t = Date.now();  // Just any non-constant double value.
  var o = {['p']: 1, t};
};

function caller() {
  test();
};
__native_PrepareFunctionForOptimization(caller);
caller();
caller();
__native_OptimizeFunctionOnNextCall(caller);
caller();
