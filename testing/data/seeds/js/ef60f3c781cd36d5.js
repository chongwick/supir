Array.prototype[1] = "element 1";
function test(a) {
  a.shift();
  return a;
};
__native_PrepareFunctionForOptimization(test);
assertEquals(['element 1', {}], test([0, , {}]));
assertEquals(['element 1', 10], test([9, , 10]));
__native_OptimizeFunctionOnNextCall(test);
assertEquals(['element 1', 10], test([9, , 10]));
