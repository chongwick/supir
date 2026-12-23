function __f_1() {
  var x = 2;
  while (x-- > 0) {
    x = x;
    let o = {
      get: function () {
        x[638197]();
      }
    };
    __native_OptimizeOsr();
  }
  return x;
}
__native_PrepareFunctionForOptimization(__f_1);
assertTrue(__f_1() === -1);
