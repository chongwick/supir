var b = false;

function change_o() {
  if (b) o = { y : 1, x : 0};
}
__native_NeverOptimizeFunction(change_o);

var o = { x : 1 };
function f() {
  change_o();
  return o.x;
}

__native_PrepareFunctionForOptimization(f);
f(); f();
__native_OptimizeFunctionOnNextCall(f);
b = true;
f();
