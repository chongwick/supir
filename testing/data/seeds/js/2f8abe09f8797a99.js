let nop = function () { };
function func(args) {
  var bar = 0;
  for (var arg in args) {
    try {
      for (var i = 0; i < 2; i++) {
        nop();
        bar += i[arg];
      }
    } catch (e) { }
  }
}
__native_PrepareFunctionForOptimization(func);
__native_OptimizeFunctionOnNextCall(func);
func({x: 20, y: 11});
