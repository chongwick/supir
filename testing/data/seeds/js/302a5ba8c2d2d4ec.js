function f() {
  __native__DeoptimizeNow();
  throw 1;
}

function g() {
  try { f(); } catch(e) { }
  __native_PrepareFunctionForOptimization(g);
  for (var i = 0; i < 3; ++i) if (i === 1) __native_OptimizeOsr();
  __native__DeoptimizeNow();
}
__native_PrepareFunctionForOptimization(g);

__native_OptimizeFunctionOnNextCall(g);
g();
