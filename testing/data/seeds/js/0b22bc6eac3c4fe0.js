function f(o) {
  o.x++;
};
__native_PrepareFunctionForOptimization(f);
;
var o = {x: 5};
Object.freeze(o);
f(o);
f(o);
__native_OptimizeFunctionOnNextCall(f);
f(o);
assertEquals(5, o.x);

// Compound Assignment
function f2(o) {
  o.x += 3;
};
__native_PrepareFunctionForOptimization(f2);
;
f2(o);
f2(o);
__native_OptimizeFunctionOnNextCall(f2);
f2(o);
assertEquals(5, o.x);
