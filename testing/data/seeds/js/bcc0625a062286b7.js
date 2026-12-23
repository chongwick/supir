function fct() {
  var obj = {};
  obj.length = (new Uint8ClampedArray().length);
}

__native_PrepareFunctionForOptimization(fct);
fct();
__native_OptimizeFunctionOnNextCall(fct);
fct();
