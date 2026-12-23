let dummy = {x: 0.1};

let o = {x: 0};

function f(o, v) {
  o.x = v;
};
__native_PrepareFunctionForOptimization(f);
f(o, 0);
f(o, 0);
assertEquals(Infinity, 1 / o.x);
__native_OptimizeFunctionOnNextCall(f);
f(o, -0);
assertEquals(-Infinity, 1 / o.x);
