function doShift(a) {
  var x = a.shift();
  return x;
}

function makeArray() {
  var a = [1, 2,, 3];
  a[0] = 2;
  return a;
}

__native_PrepareFunctionForOptimization(doShift);
doShift(makeArray());
doShift(makeArray());
__native_OptimizeFunctionOnNextCall(doShift);
doShift(makeArray());
assertOptimized(doShift);
