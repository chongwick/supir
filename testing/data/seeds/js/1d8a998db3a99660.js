var v = /abc/;
function f() {
  v = 1578221999;
};
__native_PrepareFunctionForOptimization(f);
;
__native_OptimizeFunctionOnNextCall(f);
f();
