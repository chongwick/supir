function inner(o) {
  "use strict"
  return 10 + o.x + 100;
}

function foo(o) {
  return 1000 + inner(o) + 10000;
}

__native_PrepareFunctionForOptimization(inner);
__native_PrepareFunctionForOptimization(foo);
assertEquals(11111, foo({x:1}));
assertEquals(11111, foo({x:1}));

__native_OptimizeMaglevOnNextCall(foo);
// The inlined inner function will deopt -- this deopt should succeed.
assertEquals(11111, foo({y:2,x:1}));
