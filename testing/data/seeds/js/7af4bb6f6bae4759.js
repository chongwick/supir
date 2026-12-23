function deopt() {
  __native_DeoptimizeFunction(fun3);
}

function fun3() {
  var r = { 113: deopt(), 113: 7 };
  return r[113];
}

__native_PrepareFunctionForOptimization(fun3);
fun3();
fun3();
__native_OptimizeFunctionOnNextCall(fun3);
var y = fun3();
assertEquals(7, y);
