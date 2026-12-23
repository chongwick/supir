function h() {
  var res = g.arguments;
  return res;
}

function g(o) {
  var res = h();
  return res;
}

function f1() {
  var o = {x: 42};
  var res = g(o);
  return 1;
}

function f0(a, b) {
  "use strict";
  return f1(5);
};
__native_PrepareFunctionForOptimization(f0);
function boom(b) {
  if (b) throw new Error("boom!");
};
__native_PrepareFunctionForOptimization(boom);
__native_NeverOptimizeFunction(h);
f0();
f0();
__native_OptimizeFunctionOnNextCall(f0);

boom(false);
boom(false);
__native_OptimizeFunctionOnNextCall(boom);

try {
  f0(1, 2, 3);
  boom(true, 1, 2, 3);
} catch (e) {
}
