function f() {
  var arguments_ = arguments;
  if (undefined) {
    while (true) {
      arguments_[0];
    }
  } else {
    __native_DeoptimizeNow();
    return arguments_[0];
  }
};
__native_PrepareFunctionForOptimization(f);
;
f(0);
f(0);
__native_OptimizeFunctionOnNextCall(f);
assertEquals(1, f(1));

function g() {
  var a = arguments;
  __native_DeoptimizeNow();
  return a.length;
};
__native_PrepareFunctionForOptimization(g);
g(1);
g(1);
__native_OptimizeFunctionOnNextCall(g);
assertEquals(1, g(1));
