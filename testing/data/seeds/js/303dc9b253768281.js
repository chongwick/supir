let dummy = { x : {} };

let o = { x : 0.1 };

function f(o, a, b) {
  o.x = a + b;
}

__native_PrepareFunctionForOptimization(f);
f(o, 0.05, 0.05);
f(o, 0.05, 0.05);
__native_OptimizeFunctionOnNextCall(f);
f(o, 0.05, 0.05);
assertOptimized(f);
