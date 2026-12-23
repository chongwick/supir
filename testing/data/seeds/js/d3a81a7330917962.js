var a = { x: 1.1 };
a.x = 0;
var G = a.x;
var o = { x: {} };

function func() {
  return {x: G};
};
__native_PrepareFunctionForOptimization(func);
func();
func();
__native_OptimizeFunctionOnNextCall(func);
assertEquals(0, func().x);
