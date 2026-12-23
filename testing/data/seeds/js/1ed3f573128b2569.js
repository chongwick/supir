var test = function() {
  var a = {'1': false, '2': false, '3': false, '4': false};
  assertEquals(false, a[1]);
  a[1] = true;
};
;
__native_PrepareFunctionForOptimization(test);
test();
test();
test();
__native_OptimizeFunctionOnNextCall(test);
test();
test();
test();
