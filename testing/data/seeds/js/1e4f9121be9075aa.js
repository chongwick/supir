function fun() {
  var f = [];
  for (let v2 = 0; v2 < 5; v2++) {
      const v3 = __native_OptimizeOsr();
      const v5 = !(v2 ?? -0.0);
      var f = v5;
      -0.0 != v5;
  }
}
__native_PrepareFunctionForOptimization(fun);
fun();
