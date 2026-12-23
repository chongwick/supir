function GetFunction() {
  var source = "return ((dividend | 0) / ((";
  for (var i = 0; i < 0x8000; i++) {
    source += "a,"
  }
  source += "a) | 0)) | 0";
  return Function("dividend", source);
}

var func = GetFunction();
__native_PrepareFunctionForOptimization(func);
assertThrows("func();");
__native_OptimizeFunctionOnNextCall(func);
assertThrows("func()");
