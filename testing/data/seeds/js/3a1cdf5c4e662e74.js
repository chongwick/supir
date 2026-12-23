function inlined(abort, n, a, b) {
  if (abort) return;
  var x = a ? true : "" + a;
  if (!a) {
    var y = n + y + 10;
    if(!b) {
      x = y;
    }
    if (x) {
      x = false;
    }
  }
  return x + 1;
}
inlined();
function optimized(abort, a, b) {
  return inlined(abort, "abc", a, b);
}
__native_PrepareFunctionForOptimization(optimized);
optimized(true);
__native_OptimizeFunctionOnNextCall(optimized);
optimized();
