function f(o) {
  return Math.floor(o.x_smi) + 1;
};
__native_PrepareFunctionForOptimization(f);
assertEquals(2, f({x_smi: 1}));
assertEquals(2, f({x_smi: 1}));
__native_OptimizeFunctionOnNextCall(f);
assertEquals(2, f({x_smi: 1}));

function f2(o) {
  return Math.floor(o.x_tagged) + 1;
};
__native_PrepareFunctionForOptimization(f2);
var o = {x_tagged: {}};
o.x_tagged = 1.4;
assertEquals(2, f2(o));
assertEquals(2, f2(o));
__native_OptimizeFunctionOnNextCall(f2);
assertEquals(2, f2(o));

function f3(o) {
  return Math.round(o.x_smi) + 1;
};
__native_PrepareFunctionForOptimization(f3);
assertEquals(2, f3({x_smi: 1}));
assertEquals(2, f3({x_smi: 1}));
__native_OptimizeFunctionOnNextCall(f3);
assertEquals(2, f3({x_smi: 1}));

function f4(o) {
  return Math.round(o.x_tagged) + 1;
};
__native_PrepareFunctionForOptimization(f4);
assertEquals(2, f4(o));
assertEquals(2, f4(o));
__native_OptimizeFunctionOnNextCall(f4);
assertEquals(2, f4(o));
