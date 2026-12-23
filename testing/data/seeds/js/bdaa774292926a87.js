var k = "0101010101010101" + "01010101";

function foo(s) {
  return k + s;
};
__native_PrepareFunctionForOptimization(foo);
foo("a");
foo("a");
__native_OptimizeFunctionOnNextCall(foo);
var x = foo("");
