var a = [{}];
function f(a) {
  a.push(Infinity);
};
__native_PrepareFunctionForOptimization(f);
f(a);
f(a);
f(a);
__native_OptimizeFunctionOnNextCall(f);
f(a);
assertEquals([{}, Infinity, Infinity, Infinity, Infinity], a);
