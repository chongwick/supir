function lazyDeopt() {
  __native_DeoptimizeFunction(test);
  return "deopt";
}

var x = {toString: lazyDeopt};

function g(x) {
  return "result";
}

function test(x) {
  return g(void (x == ''));
};
__native_PrepareFunctionForOptimization(test);
test(x);
__native_OptimizeFunctionOnNextCall(test);
assertEquals("result", test(x));
