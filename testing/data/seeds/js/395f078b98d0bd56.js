function f() { }

var foo = function() {
  return !new f();
};

function test() {
  return foo();
};

__native_PrepareFunctionForOptimization(test);
test();
__native_OptimizeFunctionOnNextCall(test);
test();
