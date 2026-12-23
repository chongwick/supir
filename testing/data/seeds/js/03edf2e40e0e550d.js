let count = 0;
Array.prototype[Symbol.iterator] = function () {
  count++;
  return {next() { return {done:true} }}
};
class c_1 {}
class c_2 extends c_1 {}
__native_PrepareFunctionForOptimization(c_2);
__native_OptimizeMaglevOnNextCall(c_2);
new c_2();
assertEquals(0, count);
