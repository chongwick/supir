var shouldThrow = false;

function h() {
  try {  // Prevent inlining in Crankshaft.
  } catch (e) {
  }
  var res = g.arguments[0].x;
  if (shouldThrow) {
    throw res;
  }
  return res;
}

function g(o) {
  h();
}

function f1() {
  var o = {x: 1};
  g(o);
  return o.x;
};
__native_PrepareFunctionForOptimization(f1);
function f2() {
  var o = {x: 2};
  g(o);
  return o.x;
};
__native_PrepareFunctionForOptimization(f2);
f1();
f2();
f1();
f2();
__native_OptimizeFunctionOnNextCall(f1);
__native_OptimizeFunctionOnNextCall(f2);
shouldThrow = true;
try {
  f1();
} catch (e) {
  assertEquals(e, 1);
}
try {
  f2();
} catch (e) {
  assertEquals(e, 2);
}
